"use strict";

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");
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
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || crypto.randomBytes(32).toString("hex");

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, "findit.sqlite"));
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
    PRIMARY KEY (user_id, course_id)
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
`);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdn.jsdelivr.net"],
        scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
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

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "AI request limit reached, please wait a few minutes." }
});

app.use("/api/", apiLimiter);

function maskCardNumber(rawCard) {
  const digits = String(rawCard || "").replace(/\D/g, "");
  if (digits.length < 8) return "8600 •••• •••• 7814";
  return `${digits.slice(0, 4)} •••• •••• ${digits.slice(-4)}`;
}

function computeInitials(name) {
  const parts = String(name || "FindIT User").trim().split(/\s+/);
  return ((parts[0]?.[0] || "F") + (parts[1]?.[0] || "I")).toUpperCase();
}

function verifyAdminKey(req, res, next) {
  const provided = String(req.headers["x-admin-key"] || "");
  const hashProvided = crypto.createHash("sha256").update(provided).digest();
  const hashActual = crypto.createHash("sha256").update(ADMIN_API_KEY).digest();

  if (!provided || !crypto.timingSafeEqual(hashProvided, hashActual)) {
    db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
      "UNAUTHORIZED_ADMIN_ATTEMPT",
      req.ip,
      "Invalid X-Admin-Key"
    );
    return res.status(403).json({ error: "Forbidden: Invalid Admin Key" });
  }
  next();
}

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
    major: row.major,
    subjectCert: row.subject_cert,
    honors: row.honors,
    pastStudentsResult: row.past_students_result,
    paymentCard: row.payment_card_masked,
    coursePrice: row.course_price,
    theme: row.theme,
    notifications: extra.notifications || { courseUpdates: true, studentReviews: true, dailyReminders: true },
    videoDefaults: extra.videoDefaults || { autoplayPreview: true, defaultQuality: "1080p HD" },
    certificates: extra.certificates || undefined,
    yearlyActivityHours: extra.yearlyActivityHours || undefined
  };
}

const loginSchema = z.object({
  email: z.string().email().max(120),
  username: z.string().min(2).max(80),
  password: z.string().min(4).max(128),
  role: z.enum(["student", "teacher"]).default("student"),
  major: z.string().max(120).optional().default("Computer Science & Engineering"),
  subjectCert: z.string().max(140).optional().default(""),
  honors: z.string().max(160).optional().default(""),
  pastStudentsResult: z.string().max(180).optional().default(""),
  paymentCard: z.string().max(40).optional().default(""),
  coursePrice: z.coerce.number().min(50000).max(20000000).optional().default(420000)
});

const syncSchema = z.object({
  user: z
    .object({
      role: z.enum(["student", "teacher"]).optional(),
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
      certificates: z.array(z.record(z.unknown())).max(50).optional(),
      yearlyActivityHours: z.array(z.number().min(0).max(24)).max(600).optional()
    })
    .optional(),
  enrollments: z
    .array(
      z.object({
        courseId: z.string().min(1).max(64),
        purchasedAt: z.string().max(20).optional(),
        paymentMethod: z.string().max(32).optional(),
        completedLessonIds: z.array(z.string().max(64)).max(200).optional()
      })
    )
    .max(200)
    .optional(),
  likedIds: z.array(z.string().max(64)).max(200).optional()
});

const aiDelegateSchema = z.object({
  taskType: z.enum(["search_tags", "moderate_review", "short_summary"]),
  payload: z.string().min(1).max(400)
});

app.post("/api/auth/login", authLimiter, async (req, res) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const emailLower = parsed.email.toLowerCase().trim();
    const existing = db.prepare("SELECT * FROM users WHERE email = ?").get(emailLower);

    const handle = parsed.username.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const initials = computeInitials(parsed.username);
    const maskedCard = maskCardNumber(parsed.paymentCard);

    let userId;
    if (!existing) {
      userId = "user-" + crypto.randomUUID().slice(0, 8);
      const passwordHash = await bcrypt.hash(parsed.password, 12);
      db.prepare(`
        INSERT INTO users (
          id, email, password_hash, name, handle, initials, role, major,
          subject_cert, honors, past_students_result, payment_card_masked, course_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
        parsed.pastStudentsResult,
        maskedCard,
        parsed.coursePrice
      );
      db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
        "USER_REGISTER",
        req.ip,
        `Registered ${emailLower} (${parsed.role})`
      );
    } else {
      const validPass = await bcrypt.compare(parsed.password, existing.password_hash);
      if (!validPass) {
        return res.status(401).json({ error: "Noto'g'ri parol (Invalid password)" });
      }
      userId = existing.id;
      db.prepare(`
        UPDATE users SET
          name = ?, handle = ?, initials = ?, role = ?, major = ?,
          subject_cert = ?, honors = ?, past_students_result = ?,
          payment_card_masked = ?, course_price = ?
        WHERE id = ?
      `).run(
        parsed.username.trim(),
        handle,
        initials,
        parsed.role,
        parsed.major,
        parsed.subjectCert,
        parsed.honors,
        parsed.pastStudentsResult,
        maskedCard,
        parsed.coursePrice,
        userId
      );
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
    res.json({ ok: true, user: sanitizeUserForClient(userRow) });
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

  const enrollments = db
    .prepare("SELECT * FROM enrollments WHERE user_id = ?")
    .all(userRow.id)
    .map((e) => ({
      courseId: e.course_id,
      userId: e.user_id,
      purchasedAt: e.purchased_at,
      paymentMethod: e.payment_method,
      completedLessonIds: JSON.parse(e.completed_lessons_json || "[]")
    }));

  const likedIds = db
    .prepare("SELECT course_id FROM likes WHERE user_id = ?")
    .all(userRow.id)
    .map((l) => l.course_id);

  res.json({
    authenticated: true,
    user: sanitizeUserForClient(userRow),
    enrollments,
    likedIds
  });
});

app.post("/api/sync", (req, res) => {
  const userRow = getAuthenticatedUser(req);
  if (!userRow) return res.status(200).json({ synced: false, guest: true });

  const parsedResult = syncSchema.safeParse(req.body || {});
  if (!parsedResult.success) {
    return res.status(400).json({ error: "Invalid sync payload" });
  }
  const { user, enrollments, likedIds } = parsedResult.data;

  db.exec("BEGIN");
  try {
    if (user) {
      const stateJson = JSON.stringify({
        notifications: user.notifications,
        videoDefaults: user.videoDefaults,
        certificates: user.certificates,
        yearlyActivityHours: user.yearlyActivityHours
      });
      db.prepare("UPDATE users SET role = ?, theme = ?, state_json = ? WHERE id = ?").run(
        user.role === "teacher" ? "teacher" : "student",
        user.theme === "dark" ? "dark" : "light",
        stateJson,
        userRow.id
      );
    }

    if (Array.isArray(enrollments)) {
      db.prepare("DELETE FROM enrollments WHERE user_id = ?").run(userRow.id);
      const ins = db.prepare(
        "INSERT INTO enrollments (user_id, course_id, purchased_at, payment_method, completed_lessons_json) VALUES (?, ?, ?, ?, ?)"
      );
      for (const enr of enrollments) {
        ins.run(
          userRow.id,
          enr.courseId,
          enr.purchasedAt || "2026-11-08",
          enr.paymentMethod || "Payme",
          JSON.stringify(enr.completedLessonIds || [])
        );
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

app.get("/api/admin/overview", verifyAdminKey, (req, res) => {
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "ADMIN_OVERVIEW",
    req.ip,
    "Fetched admin dashboard metrics"
  );

  const users = db
    .prepare(
      "SELECT id, email, name, role, major, subject_cert, payment_card_masked, course_price, created_at FROM users ORDER BY created_at DESC"
    )
    .all();
  const totalEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments").get().count;
  const totalLikes = db.prepare("SELECT COUNT(*) as count FROM likes").get().count;
  const auditLogs = db.prepare("SELECT * FROM admin_audit_log ORDER BY id DESC LIMIT 30").all();

  res.json({
    status: "OK",
    metrics: {
      registeredUsers: users.length,
      totalEnrollments,
      totalLikes
    },
    users,
    auditLogs
  });
});

app.delete("/api/admin/users/:id", verifyAdminKey, (req, res) => {
  const targetId = String(req.params.id || "").slice(0, 64);
  db.prepare("DELETE FROM enrollments WHERE user_id = ?").run(targetId);
  db.prepare("DELETE FROM likes WHERE user_id = ?").run(targetId);
  const info = db.prepare("DELETE FROM users WHERE id = ?").run(targetId);
  db.prepare("INSERT INTO admin_audit_log (action, ip_address, details) VALUES (?, ?, ?)").run(
    "DELETE_USER",
    req.ip,
    `Deleted user ${targetId}`
  );
  res.json({ deleted: info.changes > 0 });
});

app.use(express.static(path.join(__dirname, "public")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`FindIT Server running at http://localhost:${PORT}`);
  if (process.env.NODE_ENV !== "production") {
    console.log(`Admin Key configured: ${ADMIN_API_KEY.slice(0, 8)}...`);
  }
});
