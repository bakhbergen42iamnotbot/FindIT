"use strict";

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");
const vm = require("node:vm");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const { dispatchSubAgentTask } = require("./aiRouter");

const app = express();
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT) || 3000;
const PAYMENT_INSTRUCTIONS = String(process.env.PAYMENT_INSTRUCTIONS || "").trim();
if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be configured in production.");
}
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(process.env.FINDIT_DATABASE_PATH || path.join(dataDir, "findit.sqlite"));
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    handle TEXT NOT NULL,
    initials TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student',
    major TEXT DEFAULT 'Computer Science & Engineering',
    subject_cert TEXT DEFAULT '',
    honors TEXT DEFAULT '',
    past_students_result TEXT DEFAULT '',
    payment_card_masked TEXT DEFAULT '',
    course_price INTEGER DEFAULT 420000,
    theme TEXT DEFAULT 'light',
    state_json TEXT DEFAULT '{}',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS enrollments (
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    purchased_at TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    completed_lessons_json TEXT DEFAULT '[]',
    total_lessons INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, course_id)
  );

  CREATE TABLE IF NOT EXISTS course_completions (
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    completed_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course_id, lesson_id),
    FOREIGN KEY (user_id, course_id) REFERENCES enrollments(user_id, course_id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_preferences (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    preference_key TEXT NOT NULL,
    preference_value TEXT NOT NULL,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, preference_key)
  );

  CREATE TABLE IF NOT EXISTS user_activity (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_date TEXT NOT NULL,
    hours REAL NOT NULL CHECK (hours >= 0 AND hours <= 24),
    PRIMARY KEY (user_id, activity_date)
  );

  CREATE TABLE IF NOT EXISTS likes (
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    PRIMARY KEY (user_id, course_id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    course_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    user_name TEXT NOT NULL,
    rating INTEGER NOT NULL,
    text TEXT NOT NULL,
    creator_reply TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    ip_address TEXT,
    details TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS login_attempts (
    email TEXT PRIMARY KEY,
    failed_attempts INTEGER NOT NULL DEFAULT 0,
    locked_at TEXT,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    creator_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    price INTEGER NOT NULL CHECK (price > 0),
    subscription_price INTEGER NOT NULL DEFAULT 0 CHECK (subscription_price >= 0),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'rejected')),
    content_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    payment_type TEXT NOT NULL CHECK (payment_type IN ('purchase', 'subscription')),
    payment_method TEXT NOT NULL CHECK (payment_method IN ('Payme', 'Click Up', 'Uzum Bank')),
    amount INTEGER NOT NULL CHECK (amount > 0),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'rejected')),
    payment_reference TEXT UNIQUE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    confirmed_at TEXT
  );

  CREATE TABLE IF NOT EXISTS subscriptions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id TEXT NOT NULL,
    payment_id TEXT NOT NULL UNIQUE REFERENCES payments(id),
    status TEXT NOT NULL CHECK (status IN ('active', 'expired', 'cancelled')),
    starts_at TEXT NOT NULL,
    ends_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const enrollmentColumns = db.prepare("PRAGMA table_info(enrollments)").all().map((column) => column.name);
if (!enrollmentColumns.includes("total_lessons")) {
  db.exec("ALTER TABLE enrollments ADD COLUMN total_lessons INTEGER NOT NULL DEFAULT 0");
}
if (!enrollmentColumns.includes("access_type")) {
  db.exec("ALTER TABLE enrollments ADD COLUMN access_type TEXT NOT NULL DEFAULT 'lifetime'");
}
if (!enrollmentColumns.includes("expires_at")) {
  db.exec("ALTER TABLE enrollments ADD COLUMN expires_at TEXT");
}

const seedWindow = { FindIt: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "public", "js", "seed-store.js"), "utf8"),
  { window: seedWindow },
  { filename: "public/js/seed-store.js" }
);
const BUILT_IN_COURSES = seedWindow.FindIt.seed.COURSES;

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"]
      }
    }
  })
);

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || false,
    credentials: true
  })
);
app.use(express.json({ limit: "250kb" }));
app.use(cookieParser());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 350,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later." }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts, please wait 15 minutes." }
});
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "AI request limit reached, please wait a few minutes." }
});

app.use("/api/", apiLimiter);

function computeInitials(name) {
  const parts = String(name || "FindIT User").trim().split(/\s+/);
  return ((parts[0]?.[0] || "F") + (parts[1]?.[0] || "I")).toUpperCase();
}

function requireAdmin(req, res, next) {
  const user = getAuthenticatedUser(req);
  if (!user || user.role !== "admin") {
    db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
      "UNAUTHORIZED_ADMIN_ATTEMPT",
      req.ip,
      "Admin endpoint denied"
    );
    return res.status(403).json({ error: "Forbidden" });
  }
  req.adminUser = user;
  next();
}

function requireAuthenticatedUser(req, res, next) {
  const user = getAuthenticatedUser(req);
  if (!user) return res.status(401).json({ error: "Authentication required" });
  req.authenticatedUser = user;
  next();
}

function isLoginLocked(lockedAt) {
  if (!lockedAt) return false;
  const lockedAtMs = Date.parse(String(lockedAt).replace(" ", "T") + "Z");
  return !Number.isFinite(lockedAtMs) || Date.now() - lockedAtMs < LOGIN_LOCKOUT_MS;
}

const ACTIVITY_DAYS = 546;
const DAY_MS = 24 * 60 * 60 * 1000;

function formatUtcDate(date) {
  return date.toISOString().slice(0, 10);
}

function getActivityWindow() {
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const start = new Date(end.getTime() - (ACTIVITY_DAYS - 1) * DAY_MS);
  return { start, end };
}

function saveActivityHours(userId, hours) {
  const values = Array.isArray(hours) ? hours.slice(-ACTIVITY_DAYS) : [];
  const { start, end } = getActivityWindow();
  const startDate = formatUtcDate(start);
  const endDate = formatUtcDate(end);
  db.prepare("DELETE FROM user_activity WHERE user_id = ? AND activity_date BETWEEN ? AND ?")
    .run(userId, startDate, endDate);

  const insertActivity = db.prepare(
    "INSERT INTO user_activity (user_id, activity_date, hours) VALUES (?, ?, ?)"
  );
  const firstIndex = ACTIVITY_DAYS - values.length;
  for (let i = 0; i < values.length; i += 1) {
    const activityHours = Math.max(0, Math.min(24, Number(values[i]) || 0));
    if (activityHours === 0) continue;
    const activityDate = new Date(start.getTime() + (firstIndex + i) * DAY_MS);
    insertActivity.run(userId, formatUtcDate(activityDate), activityHours);
  }
}

function getActivityHours(userId) {
  const { start, end } = getActivityWindow();
  const startDate = formatUtcDate(start);
  const endDate = formatUtcDate(end);
  const hours = new Array(ACTIVITY_DAYS).fill(0);
  const rows = db.prepare(
    "SELECT activity_date, hours FROM user_activity WHERE user_id = ? AND activity_date BETWEEN ? AND ?"
  ).all(userId, startDate, endDate);
  for (const row of rows) {
    const index = Math.floor((Date.parse(`${row.activity_date}T00:00:00Z`) - start.getTime()) / DAY_MS);
    if (index >= 0 && index < ACTIVITY_DAYS) hours[index] = row.hours;
  }
  return hours;
}

function setUserPreference(userId, key, value, insertOnly = false) {
  const sql = insertOnly
    ? "INSERT OR IGNORE INTO user_preferences (user_id, preference_key, preference_value) VALUES (?, ?, ?)"
    : `INSERT INTO user_preferences (user_id, preference_key, preference_value)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id, preference_key) DO UPDATE SET
         preference_value = excluded.preference_value,
         updated_at = CURRENT_TIMESTAMP`;
  db.prepare(sql).run(userId, key, JSON.stringify(value));
}

function getCourseById(courseId) {
  const storedCourse = db.prepare("SELECT content_json FROM courses WHERE id = ?").get(courseId);
  if (storedCourse) return JSON.parse(storedCourse.content_json);
  return BUILT_IN_COURSES.find((course) => course.id === courseId) || null;
}

function getCourseLessonIds(course) {
  return new Set((course?.sections || []).flatMap((section) =>
    (section.lessons || []).map((lesson) => lesson.id)
  ));
}

function getProgressShareData(userId, period) {
  const periodDays = { day: 1, week: 7, month: 30, year: 365 }[period];
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  end.setUTCDate(end.getUTCDate() + 1);
  const start = new Date(end.getTime() - periodDays * DAY_MS);
  const startDate = formatUtcDate(start);
  const endExclusiveDate = formatUtcDate(end);
  const endDate = formatUtcDate(new Date(end.getTime() - DAY_MS));
  const startTimestamp = `${startDate} 00:00:00`;
  const endTimestamp = `${endExclusiveDate} 00:00:00`;

  const activityRows = db.prepare(`
    SELECT activity_date, hours FROM user_activity
    WHERE user_id = ? AND activity_date >= ? AND activity_date < ? AND hours > 0
    ORDER BY activity_date
  `).all(userId, startDate, endExclusiveDate);
  const hoursByDate = new Map(activityRows.map((row) => [row.activity_date, row.hours]));
  const totalHours = activityRows.reduce((sum, row) => sum + row.hours, 0);
  let longestStreak = 0;
  let currentStreak = 0;
  let previousDay = null;
  for (const row of activityRows) {
    const currentDay = Date.parse(`${row.activity_date}T00:00:00Z`);
    currentStreak = previousDay !== null && currentDay - previousDay === DAY_MS
      ? currentStreak + 1
      : 1;
    longestStreak = Math.max(longestStreak, currentStreak);
    previousDay = currentDay;
  }

  const activity = [];
  for (let day = start.getTime(); day < end.getTime(); day += DAY_MS) {
    const date = formatUtcDate(new Date(day));
    activity.push({ date, hours: hoursByDate.get(date) || 0 });
  }

  const completionRows = db.prepare(`
    SELECT course_id, lesson_id, completed_at FROM course_completions
    WHERE user_id = ? AND julianday(completed_at) >= julianday(?)
      AND julianday(completed_at) < julianday(?)
    ORDER BY completed_at DESC
  `).all(userId, startTimestamp, endTimestamp);
  const coursesById = new Map();
  for (const completion of completionRows) {
    const course = getCourseById(completion.course_id);
    if (!course) continue;
    const unit = (course.sections || []).flatMap((section) => section.lessons || [])
      .find((lesson) => lesson.id === completion.lesson_id);
    if (!unit) continue;

    if (!coursesById.has(course.id)) {
      coursesById.set(course.id, {
        courseId: course.id,
        title: course.title,
        totalUnits: getCourseLessonIds(course).size,
        units: []
      });
    }
    coursesById.get(course.id).units.push({
      title: unit.title,
      completedAt: completion.completed_at
    });
  }

  const courses = Array.from(coursesById.values()).map((course) => ({
    ...course,
    progressPercent: course.totalUnits
      ? Math.min(100, Math.round((course.units.length / course.totalUnits) * 100))
      : 0
  }));
  const completedUnits = courses.reduce((count, course) => count + course.units.length, 0);
  const activeDays = activityRows.length;
  const studyMinutes = Math.round(totalHours * 60);

  return {
    period,
    startDate,
    endDate,
    timezone: "UTC",
    activeDays,
    studyMinutes,
    longestStreak,
    activity,
    courses,
    completedUnits,
    hasProgress: activeDays > 0 || completedUnits > 0
  };
}

function getUserPreferences(userId) {
  const preferences = {};
  const rows = db.prepare(
    "SELECT preference_key, preference_value FROM user_preferences WHERE user_id = ?"
  ).all(userId);
  for (const row of rows) {
    try {
      preferences[row.preference_key] = JSON.parse(row.preference_value);
    } catch (error) {
      console.warn(`Ignoring invalid stored preference "${row.preference_key}" for user ${userId}.`);
    }
  }
  return preferences;
}

function migrateLegacyUserData() {
  const legacyEnrollments = db.prepare(
    "SELECT user_id, course_id, completed_lessons_json FROM enrollments WHERE completed_lessons_json IS NOT NULL AND completed_lessons_json != '[]'"
  ).all();
  const insertCompletion = db.prepare(
    "INSERT OR IGNORE INTO course_completions (user_id, course_id, lesson_id) VALUES (?, ?, ?)"
  );
  const clearLegacyCompletions = db.prepare(
    "UPDATE enrollments SET completed_lessons_json = '[]' WHERE user_id = ? AND course_id = ?"
  );
  for (const enrollment of legacyEnrollments) {
    const course = getCourseById(enrollment.course_id);
    const validLessonIds = getCourseLessonIds(course);
    let lessonIds;
    try {
      lessonIds = JSON.parse(enrollment.completed_lessons_json);
    } catch (error) {
      console.warn(`Skipping invalid legacy completion data for ${enrollment.user_id}/${enrollment.course_id}.`);
      continue;
    }
    if (!Array.isArray(lessonIds)) continue;
    for (const lessonId of lessonIds) {
      if (typeof lessonId === "string" && validLessonIds.has(lessonId)) {
        insertCompletion.run(enrollment.user_id, enrollment.course_id, lessonId);
      }
    }
    clearLegacyCompletions.run(enrollment.user_id, enrollment.course_id);
  }

  const users = db.prepare("SELECT id, major, state_json FROM users").all();
  for (const user of users) {
    if (user.major) setUserPreference(user.id, "major", user.major, true);

    let legacyState;
    try {
      legacyState = JSON.parse(user.state_json || "{}");
    } catch (error) {
      console.warn(`Skipping invalid legacy profile state for user ${user.id}.`);
      continue;
    }
    if (!legacyState || typeof legacyState !== "object" || Array.isArray(legacyState)) continue;

    if (legacyState.notifications) setUserPreference(user.id, "notifications", legacyState.notifications, true);
    if (legacyState.videoDefaults) setUserPreference(user.id, "videoDefaults", legacyState.videoDefaults, true);
    if (Array.isArray(legacyState.yearlyActivityHours)) {
      const existingActivity = db.prepare("SELECT COUNT(*) AS count FROM user_activity WHERE user_id = ?").get(user.id).count;
      if (!existingActivity) saveActivityHours(user.id, legacyState.yearlyActivityHours);
    }

    if (legacyState.notifications || legacyState.videoDefaults || Array.isArray(legacyState.yearlyActivityHours)) {
      const cleanState = { certificates: legacyState.certificates };
      db.prepare("UPDATE users SET state_json = ? WHERE id = ?").run(JSON.stringify(cleanState), user.id);
    }
  }
}

function getCompletedLessonIds(userId, courseId) {
  return db.prepare(
    "SELECT lesson_id FROM course_completions WHERE user_id = ? AND course_id = ? ORDER BY completed_at, lesson_id"
  ).all(userId, courseId).map((row) => row.lesson_id);
}

function buildUserState(userRow) {
  db.prepare(`
    UPDATE subscriptions SET status = 'expired'
    WHERE user_id = ? AND status = 'active' AND julianday(ends_at) <= julianday('now')
  `).run(userRow.id);
  const enrollments = db.prepare(`
    SELECT * FROM enrollments
    WHERE user_id = ? AND (
      access_type = 'lifetime' OR
      (access_type = 'subscription' AND julianday(expires_at) > julianday('now'))
    )
    ORDER BY purchased_at DESC
  `).all(userRow.id).flatMap((enrollment) => {
    const course = getCourseById(enrollment.course_id);
    if (!course) return [];
    const validLessonIds = getCourseLessonIds(course);
    const completedLessonIds = getCompletedLessonIds(enrollment.user_id, enrollment.course_id)
      .filter((lessonId) => validLessonIds.has(lessonId));
    return [{
      courseId: enrollment.course_id,
      userId: enrollment.user_id,
      purchasedAt: enrollment.purchased_at,
      paymentMethod: enrollment.payment_method,
      totalLessons: validLessonIds.size,
      completedLessonIds
    }];
  });
  const likedIds = db.prepare("SELECT course_id FROM likes WHERE user_id = ?").all(userRow.id)
    .map((like) => like.course_id);
  const subscriptions = db.prepare(`
    SELECT id, course_id AS courseId, status, starts_at AS startsAt, ends_at AS endsAt
    FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC
  `).all(userRow.id);
  const payments = db.prepare(`
    SELECT id, course_id AS courseId, payment_type AS type, payment_method AS method,
      amount, status, created_at AS createdAt
    FROM payments WHERE user_id = ? ORDER BY created_at DESC
  `).all(userRow.id);
  return {
    authenticated: true,
    user: sanitizeUserForClient(userRow),
    enrollments,
    likedIds,
    subscriptions,
    payments
  };
}

if (enrollmentColumns.includes("completed_lessons_json")) migrateLegacyUserData();

function getAuthenticatedUser(req) {
  const token = req.cookies?.findit_token;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
    return db.prepare("SELECT * FROM users WHERE id = ?").get(decoded.userId) || null;
  } catch (e) {
    return null;
  }
}

function sanitizeUserForClient(row) {
  if (!row) return null;
  const preferences = getUserPreferences(row.id);
  let extra = {};
  try {
    extra = JSON.parse(row.state_json || "{}");
  } catch (e) {}
  return {
    id: row.id,
    hasCompletedLogin: true,
    role: row.role,
    email: row.email,
    name: row.name,
    handle: row.handle,
    initials: row.initials,
    major: preferences.major || row.major,
    subjectCert: row.subject_cert,
    honors: row.honors,
    pastStudentsResult: row.past_students_result,
    theme: row.theme,
    preferences,
    notifications: preferences.notifications || { courseUpdates: true, studentReviews: true, dailyReminders: true },
    videoDefaults: preferences.videoDefaults || { autoplayPreview: true, defaultQuality: "1080p HD" },
    certificates: extra.certificates || undefined,
    yearlyActivityHours: getActivityHours(row.id)
  };
}

const loginSchema = z.object({
  email: z.string().email().max(120),
  username: z.string().min(2).max(80),
  password: z.string().min(1).max(128),
  role: z.enum(["student", "teacher"]).default("student"),
  major: z.string().max(120).optional().default("Computer Science & Engineering"),
  subjectCert: z.string().max(140).optional().default(""),
  honors: z.string().max(160).optional().default(""),
  pastStudentsResult: z.string().max(180).optional().default("")
});

const progressShareQuerySchema = z.object({
  period: z.enum(["day", "week", "month", "year"])
});

const syncSchema = z.object({
  user: z
    .object({
      major: z.string().trim().min(1).max(120).optional(),
      theme: z.enum(["light", "dark"]).optional(),
      notifications: z
        .object({
          courseUpdates: z.boolean().optional(),
          studentReviews: z.boolean().optional(),
          dailyReminders: z.boolean().optional()
        })
        .optional(),
      videoDefaults: z
        .object({
          autoplayPreview: z.boolean().optional(),
          defaultQuality: z.string().max(32).optional()
        })
        .optional(),
      certificates: z.array(z.record(z.string(), z.unknown())).max(50).optional(),
      yearlyActivityHours: z.array(z.number().min(0).max(24)).max(600).optional()
    })
    .optional(),
  likedIds: z.array(z.string().max(64)).max(200).optional()
});

const aiDelegateSchema = z.object({
  taskType: z.enum(["search_tags", "moderate_review", "short_summary"]),
  payload: z.string().min(1).max(400)
});

const courseCreateSchema = z.object({
  title: z.string().trim().min(4).max(120),
  category: z.string().trim().min(2).max(60),
  shortDesc: z.string().trim().min(20).max(500),
  price: z.number().int().min(50000).max(20000000),
  subscriptionPrice: z.number().int().min(0).max(20000000).default(0),
  sections: z.array(z.object({
    title: z.string().trim().min(2).max(120),
    lessons: z.array(z.object({
      title: z.string().trim().min(2).max(160),
      type: z.enum(["video", "text", "pdf"]).default("text"),
      durationMin: z.number().int().min(1).max(600).default(25),
      content: z.string().max(1000).default("")
    })).min(1).max(50)
  })).min(1).max(20)
}).superRefine((course, context) => {
  const lessonCount = course.sections.reduce((total, section) => total + section.lessons.length, 0);
  if (lessonCount > 200) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["sections"], message: "A course can contain at most 200 lessons." });
  }
});

const paymentSchema = z.object({
  courseId: z.string().min(1).max(64),
  type: z.enum(["purchase", "subscription"]).default("purchase"),
  method: z.enum(["Payme", "Click Up", "Uzum Bank"])
});

app.post(["/api/auth/login", "/api/auth/register"], authLimiter, async (req, res) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const emailLower = parsed.email.toLowerCase().trim();
    const existing = db.prepare("SELECT * FROM users WHERE email = ?").get(emailLower);

    let userId;
    if (!existing) {
      if (parsed.password.length < 12) {
        return res.status(400).json({ error: "New accounts require a password of at least 12 characters." });
      }

      const handle = parsed.username.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const initials = computeInitials(parsed.username);
      userId = "user-" + crypto.randomUUID().slice(0, 8);
      const passwordHash = await bcrypt.hash(parsed.password, 12);
      db.prepare(`
        INSERT INTO users (
          id, email, password_hash, name, handle, initials, role, major,
          subject_cert, honors, past_students_result
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        userId,
        emailLower,
        passwordHash,
        parsed.username.trim(),
        handle,
        initials,
        parsed.role,
        parsed.major,
        parsed.subjectCert,
        parsed.honors,
        parsed.pastStudentsResult
      );
      setUserPreference(userId, "major", parsed.major);
      db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
        "USER_REGISTER",
        req.ip,
        `Registered ${emailLower} (${parsed.role})`
      );
    } else {
      const attempt = db.prepare("SELECT failed_attempts, locked_at FROM login_attempts WHERE email = ?").get(emailLower);
      if (attempt && isLoginLocked(attempt.locked_at)) {
        return res.status(429).json({
          error: "This account is temporarily locked after repeated failed password attempts. Try again later.",
          locked: true,
          failedAttempts: attempt.failed_attempts
        });
      }
      if (attempt && attempt.locked_at) {
        db.prepare("DELETE FROM login_attempts WHERE email = ?").run(emailLower);
      }

      const validPass = await bcrypt.compare(parsed.password, existing.password_hash);
      if (!validPass) {
        const updatedAttempt = db.prepare(`
          INSERT INTO login_attempts (email, failed_attempts)
          VALUES (?, 1)
          ON CONFLICT(email) DO UPDATE SET
            failed_attempts = login_attempts.failed_attempts + 1,
            updated_at = CURRENT_TIMESTAMP
          RETURNING failed_attempts
        `).get(emailLower);
        const failedAttempts = updatedAttempt.failed_attempts;
        const locked = failedAttempts > 10;

        if (locked) {
          db.prepare("UPDATE login_attempts SET locked_at = COALESCE(locked_at, CURRENT_TIMESTAMP) WHERE email = ?").run(emailLower);
        }
        db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
          locked ? "ACCOUNT_TEMPORARILY_LOCKED" : "INVALID_PASSWORD",
          req.ip,
          `${failedAttempts} failed password attempts`
        );

        return res.status(locked ? 429 : 401).json({
          error: locked
            ? "This account is temporarily locked after repeated failed password attempts. Try again later."
            : failedAttempts === 10
              ? "Incorrect password. One more failed attempt will temporarily lock this account."
              : "Incorrect email or password.",
          failedAttempts,
          remainingAttempts: Math.max(0, 11 - failedAttempts),
          locked
        });
      }

      const currentAttempt = db.prepare("SELECT failed_attempts, locked_at FROM login_attempts WHERE email = ?").get(emailLower);
      if (currentAttempt && isLoginLocked(currentAttempt.locked_at)) {
        return res.status(429).json({
          error: "This account is temporarily locked after repeated failed password attempts. Try again later.",
          locked: true,
          failedAttempts: currentAttempt.failed_attempts
        });
      }
      db.prepare("DELETE FROM login_attempts WHERE email = ?").run(emailLower);

      userId = existing.id;
    }

    const token = jwt.sign({ userId, role: parsed.role }, JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "7d"
    });
    res.cookie("findit_token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production" && req.secure,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    const userRow = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    res.json({ ok: true, ...buildUserState(userRow) });
  } catch (err) {
    res.status(400).json({ error: err.errors ? err.errors[0].message : "Invalid login request" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  res.clearCookie("findit_token", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production" && req.secure
  });
  res.json({ ok: true });
});

app.get("/api/state", (req, res) => {
  const userRow = getAuthenticatedUser(req);
  if (!userRow) return res.json({ authenticated: false });
  res.json(buildUserState(userRow));
});

app.get("/api/progress/share", requireAuthenticatedUser, (req, res) => {
  const parsed = progressShareQuerySchema.safeParse({ period: req.query.period });
  if (!parsed.success) {
    return res.status(400).json({ error: "Choose a valid progress period." });
  }
  res.json(getProgressShareData(req.authenticatedUser.id, parsed.data.period));
});

app.get("/api/courses", (req, res) => {
  const user = getAuthenticatedUser(req);
  const customCourses = db.prepare(`
    SELECT content_json, status, creator_id
    FROM courses
    WHERE status = 'published' OR creator_id = ? OR ? = 'admin'
    ORDER BY created_at DESC
  `).all(user?.id || "", user?.role || "");
  res.json({
    courses: BUILT_IN_COURSES.concat(customCourses.map((row) => ({
      ...JSON.parse(row.content_json),
      status: row.status
    })))
  });
});

app.patch("/api/profile/role", requireAuthenticatedUser, (req, res) => {
  const parsed = z.object({ role: z.enum(["student", "teacher"]) }).safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: "Invalid role" });
  db.prepare("UPDATE users SET role = ? WHERE id = ?").run(parsed.data.role, req.authenticatedUser.id);
  res.json({ ok: true, user: sanitizeUserForClient(
    db.prepare("SELECT * FROM users WHERE id = ?").get(req.authenticatedUser.id)
  ) });
});

app.post("/api/courses", requireAuthenticatedUser, (req, res) => {
  if (req.authenticatedUser.role !== "teacher") {
    return res.status(403).json({ error: "Teacher account required to create courses." });
  }
  const parsed = courseCreateSchema.safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });

  const courseId = `course-${crypto.randomUUID()}`;
  const slugBase = parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
  const course = {
    id: courseId,
    slug: `${slugBase}-${courseId.slice(-8)}`,
    title: parsed.data.title,
    category: parsed.data.category,
    certificateTarget: parsed.data.category,
    shortDesc: parsed.data.shortDesc,
    price: parsed.data.price,
    subscriptionPrice: parsed.data.subscriptionPrice,
    creatorId: req.authenticatedUser.id,
    creatorName: req.authenticatedUser.name,
    creatorHandle: req.authenticatedUser.handle,
    teacherHonors: req.authenticatedUser.honors,
    pastStudentsResult: req.authenticatedUser.past_students_result,
    rating: 0,
    reviewCount: 0,
    subscribers: 0,
    durationHours: Math.max(1, Math.ceil(parsed.data.sections.reduce(
      (minutes, section) => minutes + section.lessons.reduce((sum, lesson) => sum + lesson.durationMin, 0), 0
    ) / 60)),
    modulesCount: parsed.data.sections.length,
    level: "Beginner",
    language: "Uzbek",
    updatedDate: new Date().toISOString().slice(0, 10),
    iconType: "custom",
    sections: parsed.data.sections.map((section) => ({
      title: section.title,
      lessons: section.lessons.map((lesson) => ({
        ...lesson,
        id: `lesson-${crypto.randomUUID()}`
      }))
    })),
    status: "draft"
  };
  db.prepare(`
    INSERT INTO courses (id, slug, creator_id, price, subscription_price, status, content_json)
    VALUES (?, ?, ?, ?, ?, 'draft', ?)
  `).run(
    course.id,
    course.slug,
    req.authenticatedUser.id,
    course.price,
    course.subscriptionPrice,
    JSON.stringify(course)
  );
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "COURSE_CREATED",
    req.ip,
    `Draft course ${course.id} created`
  );
  res.status(201).json({ course });
});

app.put("/api/courses/:courseId/lessons/:lessonId", requireAuthenticatedUser, (req, res) => {
  const { courseId, lessonId } = req.params;
  const parsed = z.object({ completed: z.boolean() }).safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: "Invalid lesson progress update." });
  const enrollment = db.prepare(`
    SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ? AND (
      access_type = 'lifetime' OR
      (access_type = 'subscription' AND julianday(expires_at) > julianday('now'))
    )
  `).get(req.authenticatedUser.id, courseId);
  if (!enrollment) return res.status(403).json({ error: "An active course enrollment is required." });

  const course = getCourseById(courseId);
  if (!course || !getCourseLessonIds(course).has(lessonId)) {
    return res.status(404).json({ error: "Lesson not found in this course." });
  }
  if (parsed.data.completed) {
    db.prepare("INSERT OR IGNORE INTO course_completions (user_id, course_id, lesson_id) VALUES (?, ?, ?)")
      .run(req.authenticatedUser.id, courseId, lessonId);
  } else {
    db.prepare("DELETE FROM course_completions WHERE user_id = ? AND course_id = ? AND lesson_id = ?")
      .run(req.authenticatedUser.id, courseId, lessonId);
  }
  const completedLessonIds = getCompletedLessonIds(req.authenticatedUser.id, courseId)
    .filter((id) => getCourseLessonIds(course).has(id));
  const totalLessons = getCourseLessonIds(course).size;
  res.json({
    courseId,
    completedLessonIds,
    completed: completedLessonIds.length,
    total: totalLessons,
    percent: totalLessons ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0
  });
});

function hasCourseAccess(userId, courseId) {
  return Boolean(db.prepare(`
    SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ? AND (
      access_type = 'lifetime' OR
      (access_type = 'subscription' AND julianday(expires_at) > julianday('now'))
    )
  `).get(userId, courseId));
}

app.post("/api/payments", requireAuthenticatedUser, (req, res) => {
  const parsed = paymentSchema.safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: "Invalid payment request." });
  if (!PAYMENT_INSTRUCTIONS) {
    return res.status(503).json({ error: "Payments are not configured. Set PAYMENT_INSTRUCTIONS before accepting orders." });
  }
  const course = getCourseById(parsed.data.courseId);
  if (!course) return res.status(404).json({ error: "Course not found." });
  if (course.creatorId === req.authenticatedUser.id) {
    return res.status(403).json({ error: "Course creators cannot purchase their own course." });
  }
  const storedCourse = db.prepare("SELECT status FROM courses WHERE id = ?").get(course.id);
  if (storedCourse && storedCourse.status !== "published") {
    return res.status(404).json({ error: "Course is not available for purchase." });
  }
  if (parsed.data.type === "purchase" && hasCourseAccess(req.authenticatedUser.id, course.id)) {
    return res.status(409).json({ error: "You already have access to this course." });
  }
  const amount = parsed.data.type === "subscription"
    ? Number(course.subscriptionPrice) || 0
    : Number(course.price) || 0;
  if (amount < 1) return res.status(400).json({ error: "This course does not offer that payment option." });
  if (parsed.data.type === "subscription" && db.prepare(`
    SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ? AND access_type = 'lifetime'
  `).get(req.authenticatedUser.id, course.id)) {
    return res.status(409).json({ error: "Lifetime course access is already active." });
  }

  const pending = db.prepare(`
    SELECT id, course_id, payment_type, payment_method, amount, status, created_at
    FROM payments WHERE user_id = ? AND course_id = ? AND payment_type = ? AND status = 'pending'
  `).get(req.authenticatedUser.id, course.id, parsed.data.type);
  if (pending && pending.payment_method !== parsed.data.method) {
    return res.status(409).json({ error: `A pending payment already exists using ${pending.payment_method}.` });
  }
  if (pending) return res.status(200).json({ payment: pending, instructions: PAYMENT_INSTRUCTIONS });

  const paymentId = `pay-${crypto.randomUUID()}`;
  db.prepare(`
    INSERT INTO payments (id, user_id, course_id, payment_type, payment_method, amount)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    paymentId,
    req.authenticatedUser.id,
    course.id,
    parsed.data.type,
    parsed.data.method,
    amount
  );
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "PAYMENT_CREATED",
    req.ip,
    `Pending ${parsed.data.type} payment ${paymentId}`
  );
  res.status(201).json({
    payment: {
      id: paymentId,
      courseId: course.id,
      type: parsed.data.type,
      method: parsed.data.method,
      amount,
      status: "pending"
    },
    instructions: PAYMENT_INSTRUCTIONS
  });
});

app.post("/api/sync", (req, res) => {
  const userRow = getAuthenticatedUser(req);
  if (!userRow) return res.status(200).json({ synced: false, guest: true });

  const parsedResult = syncSchema.safeParse(req.body || {});
  if (!parsedResult.success) {
    return res.status(400).json({ error: "Invalid sync payload" });
  }
  const { user, likedIds } = parsedResult.data;

  db.exec("BEGIN");
  try {
    if (user) {
      if (user.theme !== undefined) {
        db.prepare("UPDATE users SET theme = ? WHERE id = ?").run(user.theme, userRow.id);
      }
      if (user.certificates !== undefined) {
        db.prepare("UPDATE users SET state_json = ? WHERE id = ?")
          .run(JSON.stringify({ certificates: user.certificates }), userRow.id);
      }
      if (user.major !== undefined) {
        db.prepare("UPDATE users SET major = ? WHERE id = ?").run(user.major, userRow.id);
        setUserPreference(userRow.id, "major", user.major);
      }
      if (user.notifications !== undefined) {
        setUserPreference(userRow.id, "notifications", Object.assign({
          courseUpdates: true,
          studentReviews: true,
          dailyReminders: true
        }, user.notifications));
      }
      if (user.videoDefaults !== undefined) {
        setUserPreference(userRow.id, "videoDefaults", Object.assign({
          autoplayPreview: true,
          defaultQuality: "1080p HD"
        }, user.videoDefaults));
      }
      if (user.yearlyActivityHours !== undefined) {
        saveActivityHours(userRow.id, user.yearlyActivityHours);
      }
    }

    if (Array.isArray(likedIds)) {
      db.prepare("DELETE FROM likes WHERE user_id = ?").run(userRow.id);
      const insLike = db.prepare("INSERT INTO likes (user_id, course_id) VALUES (?, ?)");
      for (const cid of likedIds) {
        insLike.run(userRow.id, cid);
      }
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    return res.status(500).json({ error: "Sync failed" });
  }

  res.json({ synced: true });
});

app.post("/api/ai/delegate", aiLimiter, async (req, res) => {
  const userRow = getAuthenticatedUser(req);
  if (!userRow) {
    return res.status(401).json({ error: "Authentication required" });
  }
  const parsed = aiDelegateSchema.safeParse(req.body || {});
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid AI task payload" });
  }
  try {
    const out = await dispatchSubAgentTask(parsed.data);
    res.json(out);
  } catch (e) {
    res.status(500).json({ error: "Sub-agent delegation failed" });
  }
});

app.post("/api/admin/payments/:paymentId/confirm", requireAdmin, (req, res) => {
  const parsed = z.object({
    paymentReference: z.string().trim().min(4).max(120)
  }).safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: "A verified provider transaction reference is required." });

  const payment = db.prepare("SELECT * FROM payments WHERE id = ?").get(req.params.paymentId);
  if (!payment) return res.status(404).json({ error: "Payment not found." });
  if (payment.status === "paid") {
    if (payment.payment_reference === parsed.data.paymentReference) {
      return res.json({ ok: true, paymentId: payment.id, status: "paid", duplicate: true });
    }
    return res.status(409).json({ error: "Payment was already confirmed with a different reference." });
  }
  if (payment.status !== "pending") return res.status(409).json({ error: "Payment is not pending." });
  if (db.prepare("SELECT 1 FROM payments WHERE payment_reference = ?").get(parsed.data.paymentReference)) {
    return res.status(409).json({ error: "This provider transaction reference has already been used." });
  }
  const alreadyEnrolled = hasCourseAccess(payment.user_id, payment.course_id);

  db.exec("BEGIN");
  try {
    db.prepare(`
      UPDATE payments SET status = 'paid', payment_reference = ?, confirmed_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = 'pending'
    `).run(parsed.data.paymentReference, payment.id);

    if (payment.payment_type === "purchase") {
      db.prepare(`
        INSERT INTO enrollments (user_id, course_id, purchased_at, payment_method, completed_lessons_json, total_lessons, access_type)
        VALUES (?, ?, ?, ?, '[]', 0, 'lifetime')
        ON CONFLICT(user_id, course_id) DO UPDATE SET
          purchased_at = excluded.purchased_at,
          payment_method = excluded.payment_method,
          access_type = 'lifetime',
          expires_at = NULL
      `).run(payment.user_id, payment.course_id, new Date().toISOString().slice(0, 10), payment.payment_method);
    } else {
      const current = db.prepare(`
        SELECT ends_at FROM subscriptions
        WHERE user_id = ? AND course_id = ? AND status = 'active'
        ORDER BY ends_at DESC LIMIT 1
      `).get(payment.user_id, payment.course_id);
      const now = new Date();
      const start = current && Date.parse(current.ends_at) > now.getTime() ? new Date(current.ends_at) : now;
      const end = new Date(start);
      const originalDay = end.getUTCDate();
      end.setUTCDate(1);
      end.setUTCMonth(end.getUTCMonth() + 1);
      const finalDay = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0)).getUTCDate();
      end.setUTCDate(Math.min(originalDay, finalDay));
      const subscriptionId = `sub-${crypto.randomUUID()}`;
      const startsAt = start.toISOString();
      const endsAt = end.toISOString();
      db.prepare(`
        INSERT INTO subscriptions (id, user_id, course_id, payment_id, status, starts_at, ends_at)
        VALUES (?, ?, ?, ?, 'active', ?, ?)
      `).run(subscriptionId, payment.user_id, payment.course_id, payment.id, startsAt, endsAt);
      db.prepare(`
        INSERT INTO enrollments (user_id, course_id, purchased_at, payment_method, completed_lessons_json, total_lessons, access_type, expires_at)
        VALUES (?, ?, ?, ?, '[]', 0, 'subscription', ?)
        ON CONFLICT(user_id, course_id) DO UPDATE SET
          payment_method = excluded.payment_method,
          access_type = CASE WHEN enrollments.access_type = 'lifetime' THEN 'lifetime' ELSE 'subscription' END,
          expires_at = CASE WHEN enrollments.access_type = 'lifetime' THEN NULL ELSE excluded.expires_at END
      `).run(payment.user_id, payment.course_id, now.toISOString().slice(0, 10), payment.payment_method, endsAt);
    }

    if (!alreadyEnrolled) {
      const courseRow = db.prepare("SELECT content_json FROM courses WHERE id = ?").get(payment.course_id);
      if (courseRow) {
        const course = JSON.parse(courseRow.content_json);
        course.subscribers = (Number(course.subscribers) || 0) + 1;
        db.prepare("UPDATE courses SET content_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
          .run(JSON.stringify(course), payment.course_id);
      }
    }

    db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
      "PAYMENT_CONFIRMED",
      req.ip,
      `Confirmed payment ${payment.id}`
    );
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    console.error("Payment confirmation failed.", error);
    return res.status(500).json({ error: "Payment confirmation failed." });
  }
  res.json({ ok: true, paymentId: payment.id, status: "paid" });
});

app.post("/api/admin/courses/:courseId/publish", requireAdmin, (req, res) => {
  const courseRow = db.prepare("SELECT content_json FROM courses WHERE id = ?").get(req.params.courseId);
  if (!courseRow) return res.status(404).json({ error: "Course not found." });
  const course = JSON.parse(courseRow.content_json);
  course.status = "published";
  db.prepare(`
    UPDATE courses SET status = 'published', content_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).run(JSON.stringify(course), req.params.courseId);
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "COURSE_PUBLISHED",
    req.ip,
    `Published course ${req.params.courseId}`
  );
  res.json({ ok: true, course });
});

app.get("/api/admin/overview", requireAdmin, (req, res) => {
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "ADMIN_OVERVIEW",
    req.ip,
    "Fetched admin dashboard metrics"
  );

  const users = db
    .prepare(
      "SELECT id, email, name, role, major, subject_cert, created_at FROM users ORDER BY created_at DESC"
    )
    .all();
  const totalEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments").get().count;
  const totalLikes = db.prepare("SELECT COUNT(*) as count FROM likes").get().count;
  const auditLogs = db.prepare("SELECT * FROM admin_audit_log ORDER BY id DESC LIMIT 30").all();
  const payments = db.prepare(`
    SELECT p.id, p.course_id, p.user_id, u.email, u.name, p.payment_type, p.payment_method,
      p.amount, p.status, p.created_at
    FROM payments p JOIN users u ON u.id = p.user_id
    ORDER BY p.created_at DESC LIMIT 100
  `).all();
  const courses = db.prepare(`
    SELECT c.id, c.content_json, c.status, c.price, c.subscription_price, u.name AS creator_name
    FROM courses c JOIN users u ON u.id = c.creator_id
    ORDER BY c.created_at DESC LIMIT 100
  `).all().map((course) => ({
    id: course.id,
    title: JSON.parse(course.content_json).title,
    status: course.status,
    price: course.price,
    subscription_price: course.subscription_price,
    creator_name: course.creator_name
  }));

  res.json({
    status: "OK",
    metrics: {
      registeredUsers: users.length,
      totalEnrollments,
      totalLikes,
      pendingPayments: payments.filter((payment) => payment.status === "pending").length,
      pendingCourses: courses.filter((course) => course.status === "draft").length
    },
    users,
    payments,
    courses,
    auditLogs
  });
});

app.delete("/api/admin/users/:id", requireAdmin, (req, res) => {
  const targetId = String(req.params.id || "").slice(0, 64);
  if (db.prepare("SELECT 1 FROM courses WHERE creator_id = ? LIMIT 1").get(targetId)) {
    return res.status(409).json({ error: "Transfer or archive this teacher's courses before deleting the account." });
  }
  db.prepare("DELETE FROM enrollments WHERE user_id = ?").run(targetId);
  db.prepare("DELETE FROM course_completions WHERE user_id = ?").run(targetId);
  db.prepare("DELETE FROM likes WHERE user_id = ?").run(targetId);
  const info = db.prepare("DELETE FROM users WHERE id = ?").run(targetId);
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "DELETE_USER",
    req.ip,
    `Deleted user ${targetId}`
  );
  res.json({ deleted: info.changes > 0 });
});

app.use("/vendor/bootstrap", express.static(path.join(__dirname, "node_modules", "bootstrap", "dist")));
app.use("/vendor/bootstrap-icons", express.static(path.join(__dirname, "node_modules", "bootstrap-icons")));
app.use(express.static(path.join(__dirname, "public")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`FindIT Server running at http://localhost:${PORT}`);
});
