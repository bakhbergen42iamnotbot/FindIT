"use strict";

const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const fs = require("node:fs/promises");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { DatabaseSync } = require("node:sqlite");
const bcrypt = require("bcryptjs");

const projectDir = path.resolve(__dirname, "..");

async function getFreePort() {
  const server = net.createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

async function startTestServer(t, prepareDatabase, paymentInstructions = "Complete a test provider transfer and supply the returned order ID.") {
  const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), "findit-security-"));
  const dbPath = path.join(dataDir, "findit.sqlite");
  if (prepareDatabase) await prepareDatabase(dbPath);
  const port = await getFreePort();
  const child = spawn(process.execPath, [path.join(projectDir, "server.js")], {
    cwd: projectDir,
    env: {
      ...process.env,
      NODE_ENV: "test",
      PORT: String(port),
      JWT_SECRET: "test-secret-with-more-than-thirty-two-characters",
      PAYMENT_INSTRUCTIONS: paymentInstructions,
      FINDIT_DATABASE_PATH: dbPath
    },
    stdio: ["ignore", "pipe", "pipe"]
  });
  let output = "";
  child.stdout.on("data", (chunk) => { output += chunk; });
  child.stderr.on("data", (chunk) => { output += chunk; });

  t.after(async () => {
    if (child.exitCode === null) {
      child.kill();
      await once(child, "exit");
    }
    await fs.rm(dataDir, { recursive: true, force: true });
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`Test server exited early:\n${output}`);
    try {
      const response = await fetch(`${baseUrl}/api/state`);
      if (response.ok) return { baseUrl, dbPath };
    } catch (error) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`Test server did not start:\n${output}`);
}

async function register(baseUrl, email, password, role = "student") {
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, username: "Test User", password, role })
  });
  return {
    response,
    body: await response.json(),
    cookie: (response.headers.get("set-cookie") || "").split(";")[0]
  };
}

test("admin access requires a server role and password lockouts expire after 15 minutes", async (t) => {
  const { baseUrl, dbPath } = await startTestServer(t);
  const anonymousState = await fetch(`${baseUrl}/api/state`);
  assert.deepEqual(await anonymousState.json(), { authenticated: false });

  const inaccessibleDatabase = await fetch(`${baseUrl}/data/findit.sqlite`);
  assert.doesNotMatch(await inaccessibleDatabase.text(), /SQLite format 3/);

  const weakRegistration = await register(baseUrl, "weak@example.test", "short");
  assert.equal(weakRegistration.response.status, 400);

  const account = await register(baseUrl, "student@example.test", "Correct-Horse-Battery-1");
  assert.equal(account.response.status, 200);
  assert.equal(account.body.user.role, "student");

  const unauthenticatedAdmin = await fetch(`${baseUrl}/api/admin/overview`);
  assert.equal(unauthenticatedAdmin.status, 403);

  const escalation = await fetch(`${baseUrl}/api/sync`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: account.cookie
    },
    body: JSON.stringify({ user: { role: "admin", theme: "dark" } })
  });
  assert.equal(escalation.status, 200);
  const deniedAdmin = await fetch(`${baseUrl}/api/admin/overview`, {
    headers: { Cookie: account.cookie }
  });
  assert.equal(deniedAdmin.status, 403);

  for (let attempt = 1; attempt <= 10; attempt += 1) {
    const failed = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "student@example.test",
        username: "Test User",
        password: "Incorrect-Password-1"
      })
    });
    assert.equal(failed.status, 401);
    if (attempt === 10) {
      assert.match((await failed.json()).error, /one more failed attempt/i);
    } else {
      await failed.body.cancel();
    }
  }

  const lockout = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "student@example.test",
      username: "Test User",
      password: "Incorrect-Password-1"
    })
  });
  assert.equal(lockout.status, 429);
  assert.equal((await lockout.json()).locked, true);

  const blockedCorrectPassword = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "student@example.test",
      username: "Test User",
      password: "Correct-Horse-Battery-1"
    })
  });
  assert.equal(blockedCorrectPassword.status, 429);

  const db = new DatabaseSync(dbPath);
  const failedAttempts = db.prepare("SELECT failed_attempts, locked_at FROM login_attempts WHERE email = ?").get("student@example.test");
  assert.equal(failedAttempts.failed_attempts, 11);
  assert.ok(failedAttempts.locked_at);

  const expiredLock = new Date(Date.now() - 16 * 60 * 1000).toISOString().replace("T", " ").slice(0, 19);
  db.prepare("UPDATE login_attempts SET locked_at = ? WHERE email = ?").run(expiredLock, "student@example.test");
  const recoveredAccount = await register(baseUrl, "student@example.test", "Correct-Horse-Battery-1");
  assert.equal(recoveredAccount.response.status, 200);
  assert.equal(db.prepare("SELECT 1 FROM login_attempts WHERE email = ?").get("student@example.test"), undefined);

  const adminAccount = await register(baseUrl, "admin@example.test", "Another-Strong-Password-2");
  assert.equal(adminAccount.response.status, 200);
  db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run("admin@example.test");
  const adminLogin = await register(baseUrl, "admin@example.test", "Another-Strong-Password-2");
  assert.equal(adminLogin.response.status, 200);
  assert.equal(adminLogin.body.user.role, "admin");
  const allowedAdmin = await fetch(`${baseUrl}/api/admin/overview`, {
    headers: { Cookie: adminLogin.cookie }
  });
  assert.equal(allowedAdmin.status, 200);
  db.close();
});

test("profile sync cannot create enrollments or lesson completions", async (t) => {
  const { baseUrl, dbPath } = await startTestServer(t);
  const account = await register(baseUrl, "learner@example.test", "Correct-Horse-Battery-1");

  assert.equal(account.response.status, 200);
  assert.equal(account.body.authenticated, true);
  assert.equal(account.body.user.paymentCard, undefined);
  assert.deepEqual(account.body.enrollments, []);
  assert.deepEqual(account.body.likedIds, []);
  assert.equal(account.body.user.major, "Computer Science & Engineering");
  assert.equal(account.body.user.yearlyActivityHours.length, 546);
  assert.ok(account.body.user.yearlyActivityHours.every((hours) => hours === 0));

  const syncResponse = await fetch(`${baseUrl}/api/sync`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: account.cookie
    },
    body: JSON.stringify({
      user: {
        major: "Mathematics",
        notifications: { dailyReminders: false },
        yearlyActivityHours: [...new Array(545).fill(0), 1.5]
      },
      enrollments: [{
        courseId: "course-1",
        purchasedAt: "2026-04-15",
        totalLessons: 5,
        completedLessonIds: ["l-101", "l-102"]
      }],
      likedIds: ["course-4"]
    })
  });
  assert.equal(syncResponse.status, 200);

  const stateResponse = await fetch(`${baseUrl}/api/state`, {
    headers: { Cookie: account.cookie }
  });
  const state = await stateResponse.json();
  assert.equal(state.user.major, "Mathematics");
  assert.equal(state.user.preferences.major, "Mathematics");
  assert.equal(state.user.notifications.dailyReminders, false);
  assert.equal(state.user.yearlyActivityHours[545], 1.5);
  assert.deepEqual(state.likedIds, ["course-4"]);
  assert.deepEqual(state.enrollments, []);

  const db = new DatabaseSync(dbPath);
  assert.equal(
    db.prepare("SELECT payment_card_masked FROM users WHERE id = ?").get(account.body.user.id).payment_card_masked,
    ""
  );
  assert.equal(
    JSON.parse(db.prepare("SELECT preference_value FROM user_preferences WHERE user_id = ? AND preference_key = 'major'").get(account.body.user.id).preference_value),
    "Mathematics"
  );
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM user_activity WHERE user_id = ?").get(account.body.user.id).count, 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM course_completions WHERE user_id = ?").get(account.body.user.id).count, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM enrollments WHERE user_id = ?").get(account.body.user.id).count, 0);
  db.close();
});

test("legacy learning state migrates into relational tables", async (t) => {
  const legacyPassword = "Legacy-Horse-Battery-3";
  const legacyHours = [...new Array(545).fill(0), 2];
  const { baseUrl, dbPath } = await startTestServer(t, async (filePath) => {
    const db = new DatabaseSync(filePath);
    db.exec(`
      CREATE TABLE users (
        id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
        name TEXT NOT NULL, handle TEXT NOT NULL, initials TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'student', major TEXT DEFAULT 'Computer Science & Engineering',
        subject_cert TEXT DEFAULT '', honors TEXT DEFAULT '', past_students_result TEXT DEFAULT '',
        payment_card_masked TEXT DEFAULT '', course_price INTEGER DEFAULT 420000,
        theme TEXT DEFAULT 'light', state_json TEXT DEFAULT '{}', created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE enrollments (
        user_id TEXT NOT NULL, course_id TEXT NOT NULL, purchased_at TEXT NOT NULL,
        payment_method TEXT NOT NULL, completed_lessons_json TEXT DEFAULT '[]',
        PRIMARY KEY (user_id, course_id)
      );
    `);
    db.prepare(`
      INSERT INTO users (id, email, password_hash, name, handle, initials, major, state_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      "legacy-user",
      "legacy@example.test",
      await bcrypt.hash(legacyPassword, 4),
      "Legacy User",
      "legacy-user",
      "LU",
      "Physics",
      JSON.stringify({
        notifications: { courseUpdates: false },
        videoDefaults: { autoplayPreview: false },
        yearlyActivityHours: legacyHours
      })
    );
    db.prepare(`
      INSERT INTO enrollments (user_id, course_id, purchased_at, payment_method, completed_lessons_json)
      VALUES (?, ?, ?, ?, ?)
    `).run("legacy-user", "course-1", "2026-03-01", "Payme", JSON.stringify(["l-101"]));
    db.close();
  });

  const account = await register(baseUrl, "legacy@example.test", legacyPassword);
  assert.equal(account.response.status, 200);
  assert.equal(account.body.user.major, "Physics");
  assert.equal(account.body.user.notifications.courseUpdates, false);
  assert.equal(account.body.user.videoDefaults.autoplayPreview, false);
  assert.equal(account.body.user.yearlyActivityHours[545], 2);
  assert.deepEqual(account.body.enrollments[0].completedLessonIds, ["l-101"]);

  const db = new DatabaseSync(dbPath);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM course_completions WHERE user_id = 'legacy-user'").get().count, 1);
  assert.equal(db.prepare("SELECT completed_lessons_json FROM enrollments WHERE user_id = 'legacy-user'").get().completed_lessons_json, "[]");
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM user_activity WHERE user_id = 'legacy-user'").get().count, 1);
  db.close();
});

test("verified payments grant server-owned course access and accurate lesson progress", async (t) => {
  const { baseUrl, dbPath } = await startTestServer(t);
  const student = await register(baseUrl, "buyer@example.test", "Correct-Horse-Battery-1");

  const deniedProgress = await fetch(`${baseUrl}/api/courses/course-1/lessons/l-101`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: student.cookie },
    body: JSON.stringify({ completed: true })
  });
  assert.equal(deniedProgress.status, 403);

  const createPayment = () => fetch(`${baseUrl}/api/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: student.cookie },
    body: JSON.stringify({ courseId: "course-1", type: "purchase", method: "Payme" })
  });
  const paymentResponse = await createPayment();
  assert.equal(paymentResponse.status, 201);
  const paymentResult = await paymentResponse.json();
  assert.equal(paymentResult.payment.amount, 360000);
  assert.equal(paymentResult.payment.status, "pending");
  assert.match(paymentResult.instructions, /transfer/i);
  const duplicatePayment = await createPayment();
  assert.equal(duplicatePayment.status, 200);
  assert.equal((await duplicatePayment.json()).payment.id, paymentResult.payment.id);

  const pendingState = await fetch(`${baseUrl}/api/state`, { headers: { Cookie: student.cookie } });
  assert.deepEqual((await pendingState.json()).enrollments, []);

  const admin = await register(baseUrl, "payments-admin@example.test", "Another-Strong-Password-2");
  const db = new DatabaseSync(dbPath);
  db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run("payments-admin@example.test");
  db.close();
  const adminLogin = await register(baseUrl, "payments-admin@example.test", "Another-Strong-Password-2");
  const confirmPayment = (paymentReference) => fetch(
    `${baseUrl}/api/admin/payments/${paymentResult.payment.id}/confirm`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: adminLogin.cookie },
      body: JSON.stringify({ paymentReference })
    }
  );
  assert.equal((await confirmPayment("tx-verified-0001")).status, 200);
  assert.equal((await confirmPayment("tx-verified-0001")).status, 200);

  const stateResponse = await fetch(`${baseUrl}/api/state`, { headers: { Cookie: student.cookie } });
  const state = await stateResponse.json();
  assert.equal(state.enrollments.length, 1);
  assert.equal(state.enrollments[0].totalLessons, 4);
  assert.deepEqual(state.enrollments[0].completedLessonIds, []);

  const markLesson = (lessonId, completed) => fetch(
    `${baseUrl}/api/courses/course-1/lessons/${lessonId}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: student.cookie },
      body: JSON.stringify({ completed })
    }
  );
  const progress = await markLesson("l-101", true);
  assert.equal(progress.status, 200);
  assert.equal((await progress.json()).percent, 25);
  const idempotentProgress = await markLesson("l-101", true);
  assert.equal((await idempotentProgress.json()).completed, 1);
  assert.equal((await markLesson("not-a-real-lesson", true)).status, 404);
  const clearedProgress = await markLesson("l-101", false);
  assert.equal((await clearedProgress.json()).percent, 0);
  assert.equal(admin.response.status, 200);
});

test("teachers create persistent draft courses and subscriptions expire after paid periods", async (t) => {
  const { baseUrl, dbPath } = await startTestServer(t);
  const teacher = await register(baseUrl, "teacher@example.test", "Teacher-Horse-Battery-3", "teacher");
  assert.equal(teacher.body.user.role, "teacher");

  const emptyCatalog = await fetch(`${baseUrl}/api/courses`, { headers: { Cookie: teacher.cookie } });
  assert.equal((await emptyCatalog.json()).courses.some((course) => course.creatorId === teacher.body.user.id), false);
  const courseResponse = await fetch(`${baseUrl}/api/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: teacher.cookie },
    body: JSON.stringify({
      title: "Practical Algebra Foundations",
      category: "Mathematics",
      shortDesc: "A structured algebra course with practice lessons.",
      price: 180000,
      subscriptionPrice: 30000,
      sections: [{
        title: "Foundations",
        lessons: [
          { title: "Expressions and variables" },
          { title: "Linear equations" }
        ]
      }]
    })
  });
  assert.equal(courseResponse.status, 201);
  const course = (await courseResponse.json()).course;
  assert.equal(course.status, "draft");
  assert.equal(course.sections[0].lessons.length, 2);
  assert.ok(course.sections[0].lessons[0].id);

  const student = await register(baseUrl, "subscriber@example.test", "Student-Horse-Battery-4");
  const studentCourseAttempt = await fetch(`${baseUrl}/api/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: student.cookie },
    body: JSON.stringify({ title: "Not allowed", category: "Other", shortDesc: "Not enough data for a valid course.", price: 50000, sections: [] })
  });
  assert.equal(studentCourseAttempt.status, 403);
  const privateDraftCatalog = await fetch(`${baseUrl}/api/courses`, { headers: { Cookie: student.cookie } });
  assert.equal((await privateDraftCatalog.json()).courses.some((item) => item.id === course.id), false);
  const hiddenCoursePayment = await fetch(`${baseUrl}/api/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: student.cookie },
    body: JSON.stringify({ courseId: course.id, type: "subscription", method: "Click Up" })
  });
  assert.equal(hiddenCoursePayment.status, 404);

  const admin = await register(baseUrl, "course-admin@example.test", "Another-Strong-Password-3");
  const db = new DatabaseSync(dbPath);
  db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run("course-admin@example.test");
  db.close();
  const adminLogin = await register(baseUrl, "course-admin@example.test", "Another-Strong-Password-3");
  const published = await fetch(`${baseUrl}/api/admin/courses/${course.id}/publish`, {
    method: "POST",
    headers: { Cookie: adminLogin.cookie }
  });
  assert.equal(published.status, 200);
  const publishedCatalog = await fetch(`${baseUrl}/api/courses`, { headers: { Cookie: student.cookie } });
  assert.equal((await publishedCatalog.json()).courses.some((item) => item.id === course.id), true);

  const subscriptionPayment = await fetch(`${baseUrl}/api/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: student.cookie },
    body: JSON.stringify({ courseId: course.id, type: "subscription", method: "Click Up" })
  });
  assert.equal(subscriptionPayment.status, 201);
  const payment = (await subscriptionPayment.json()).payment;
  assert.equal(payment.amount, 30000);
  const confirmation = await fetch(`${baseUrl}/api/admin/payments/${payment.id}/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: adminLogin.cookie },
    body: JSON.stringify({ paymentReference: "click-verified-1001" })
  });
  assert.equal(confirmation.status, 200);

  const activeStateResponse = await fetch(`${baseUrl}/api/state`, { headers: { Cookie: student.cookie } });
  const activeState = await activeStateResponse.json();
  assert.equal(activeState.enrollments[0].totalLessons, 2);
  assert.equal(activeState.subscriptions[0].status, "active");

  const database = new DatabaseSync(dbPath);
  database.prepare("UPDATE enrollments SET expires_at = '2000-01-01T00:00:00.000Z' WHERE user_id = ? AND course_id = ?")
    .run(student.body.user.id, course.id);
  database.prepare("UPDATE subscriptions SET ends_at = '2000-01-01T00:00:00.000Z' WHERE user_id = ? AND course_id = ?")
    .run(student.body.user.id, course.id);
  database.close();
  const expiredStateResponse = await fetch(`${baseUrl}/api/state`, { headers: { Cookie: student.cookie } });
  const expiredState = await expiredStateResponse.json();
  assert.deepEqual(expiredState.enrollments, []);
  assert.equal(expiredState.subscriptions[0].status, "expired");
  assert.equal(admin.response.status, 200);
});

test("payment requests fail closed until merchant instructions are configured", async (t) => {
  const { baseUrl } = await startTestServer(t, undefined, "");
  const account = await register(baseUrl, "unconfigured@example.test", "Correct-Horse-Battery-5");
  const response = await fetch(`${baseUrl}/api/payments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: account.cookie },
    body: JSON.stringify({ courseId: "course-1", type: "purchase", method: "Payme" })
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /PAYMENT_INSTRUCTIONS/);
});

test("progress share includes only activity and completed units in the selected UTC period", async (t) => {
  const { baseUrl, dbPath } = await startTestServer(t);
  const account = await register(baseUrl, "progress@example.test", "Correct-Horse-Battery-6");
  const userId = account.body.user.id;
  const db = new DatabaseSync(dbPath);
  const course = {
    id: "share-course",
    slug: "share-course",
    title: "Focused Learning",
    sections: [{
      title: "Fundamentals",
      lessons: [
        { id: "unit-today", title: "Today's unit" },
        { id: "unit-start", title: "First day in range" },
        { id: "unit-old", title: "Outside the range" },
        { id: "unit-future", title: "Future unit" }
      ]
    }]
  };
  db.prepare(`
    INSERT INTO courses (id, slug, creator_id, price, subscription_price, status, content_json)
    VALUES (?, ?, ?, 100000, 0, 'published', ?)
  `).run(course.id, course.slug, userId, JSON.stringify(course));
  db.prepare(`
    INSERT INTO enrollments (user_id, course_id, purchased_at, payment_method)
    VALUES (?, ?, ?, ?)
  `).run(userId, course.id, "2026-01-01", "Payme");

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const dateOffset = (offset) => new Date(today.getTime() + offset * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const timestampOffset = (offset, time = "12:00:00") => `${dateOffset(offset)} ${time}`;
  const insertActivity = db.prepare("INSERT INTO user_activity (user_id, activity_date, hours) VALUES (?, ?, ?)");
  insertActivity.run(userId, dateOffset(0), 1.25);
  insertActivity.run(userId, dateOffset(-3), 2.25);
  insertActivity.run(userId, dateOffset(-7), 4);
  insertActivity.run(userId, dateOffset(1), 9);

  const insertCompletion = db.prepare(`
    INSERT INTO course_completions (user_id, course_id, lesson_id, completed_at)
    VALUES (?, ?, ?, ?)
  `);
  insertCompletion.run(userId, course.id, "unit-today", timestampOffset(0));
  insertCompletion.run(userId, course.id, "unit-start", timestampOffset(-6, "00:00:00"));
  insertCompletion.run(userId, course.id, "unit-old", timestampOffset(-7));
  insertCompletion.run(userId, course.id, "unit-future", timestampOffset(1));
  db.close();

  const weeklyResponse = await fetch(`${baseUrl}/api/progress/share?period=week`, {
    headers: { Cookie: account.cookie }
  });
  assert.equal(weeklyResponse.status, 200);
  const weekly = await weeklyResponse.json();
  assert.equal(weekly.hasProgress, true);
  assert.equal(weekly.activeDays, 2);
  assert.equal(weekly.studyMinutes, 210);
  assert.equal(weekly.startDate, dateOffset(-6));
  assert.equal(weekly.endDate, dateOffset(0));
  assert.equal(weekly.activity.length, 7);
  assert.equal(weekly.completedUnits, 2);
  assert.equal(weekly.courses[0].totalUnits, 4);
  assert.equal(weekly.courses[0].progressPercent, 50);
  assert.deepEqual(
    weekly.courses[0].units.map((unit) => unit.title),
    ["Today's unit", "First day in range"]
  );

  const monthlyResponse = await fetch(`${baseUrl}/api/progress/share?period=month`, {
    headers: { Cookie: account.cookie }
  });
  const monthly = await monthlyResponse.json();
  assert.equal(monthly.activity.length, 30);
  assert.equal(monthly.activeDays, 3);
  assert.equal(monthly.completedUnits, 3);
  assert.equal(monthly.courses[0].progressPercent, 75);

  const yearlyResponse = await fetch(`${baseUrl}/api/progress/share?period=year`, {
    headers: { Cookie: account.cookie }
  });
  const yearly = await yearlyResponse.json();
  assert.equal(yearly.activity.length, 365);
  assert.equal(yearly.activeDays, 3);
  assert.equal(yearly.completedUnits, 3);

  const dailyResponse = await fetch(`${baseUrl}/api/progress/share?period=day`, {
    headers: { Cookie: account.cookie }
  });
  const daily = await dailyResponse.json();
  assert.equal(daily.activeDays, 1);
  assert.equal(daily.studyMinutes, 75);
  assert.equal(daily.completedUnits, 1);
  assert.deepEqual(daily.courses[0].units.map((unit) => unit.title), ["Today's unit"]);

  const emptyAccount = await register(baseUrl, "no-progress@example.test", "Correct-Horse-Battery-7");
  const emptyResponse = await fetch(`${baseUrl}/api/progress/share?period=week`, {
    headers: { Cookie: emptyAccount.cookie }
  });
  const empty = await emptyResponse.json();
  assert.equal(empty.hasProgress, false);
  assert.equal(empty.activeDays, 0);
  assert.equal(empty.completedUnits, 0);
  assert.deepEqual(empty.courses, []);

  const invalidPeriod = await fetch(`${baseUrl}/api/progress/share?period=all`, {
    headers: { Cookie: account.cookie }
  });
  assert.equal(invalidPeriod.status, 400);
  const unauthenticated = await fetch(`${baseUrl}/api/progress/share?period=week`);
  assert.equal(unauthenticated.status, 401);
});
