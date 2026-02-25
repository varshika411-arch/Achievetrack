import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("achievetrack.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'student',
    major TEXT,
    phone TEXT
  );

  CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending',
    feedback TEXT,
    evidenceUrl TEXT,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    isRead INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API ROUTES ---

  // Auth
  app.post("/api/auth/register", (req, res) => {
    const { name, email, password, role = 'student' } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
      const info = stmt.run(name, email, password, role);
      res.json({ id: info.lastInsertRowid, name, email, role });
    } catch (err: any) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password, role } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ? AND password = ? AND role = ?").get(email, password, role) as any;
    if (user) {
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  // Profile
  app.get("/api/users/:id", (req, res) => {
    const user = db.prepare("SELECT id, name, email, role, major, phone FROM users WHERE id = ?").get(req.params.id);
    res.json(user);
  });

  app.put("/api/users/:id", (req, res) => {
    const { name, major, phone } = req.body;
    db.prepare("UPDATE users SET name = ?, major = ?, phone = ? WHERE id = ?").run(name, major, phone, req.params.id);
    res.json({ success: true });
  });

  // Achievements
  app.get("/api/achievements", (req, res) => {
    const { userId, role } = req.query;
    let achievements;
    if (role === 'admin') {
      achievements = db.prepare(`
        SELECT a.*, u.name as userName 
        FROM achievements a 
        JOIN users u ON a.userId = u.id 
        ORDER BY date DESC
      `).all();
    } else {
      achievements = db.prepare("SELECT * FROM achievements WHERE userId = ? ORDER BY date DESC").all(userId);
    }
    res.json(achievements);
  });

  app.post("/api/achievements", (req, res) => {
    const { userId, title, category, date, description, evidenceUrl } = req.body;
    const stmt = db.prepare("INSERT INTO achievements (userId, title, category, date, description, evidenceUrl) VALUES (?, ?, ?, ?, ?, ?)");
    const info = stmt.run(userId, title, category, date, description, evidenceUrl);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/achievements/:id/status", (req, res) => {
    const { status, feedback } = req.body;
    db.prepare("UPDATE achievements SET status = ?, feedback = ? WHERE id = ?").run(status, feedback, req.params.id);
    
    // Notify user
    const achievement = db.prepare("SELECT userId, title FROM achievements WHERE id = ?").get(req.params.id) as any;
    if (achievement) {
      db.prepare("INSERT INTO notifications (userId, title, message) VALUES (?, ?, ?)")
        .run(achievement.userId, "Achievement Update", `Your achievement "${achievement.title}" status is now: ${status}`);
    }
    
    res.json({ success: true });
  });

  // Notifications
  app.get("/api/notifications/:userId", (req, res) => {
    const notifications = db.prepare("SELECT * FROM notifications WHERE userId = ? ORDER BY createdAt DESC").all(req.params.userId);
    res.json(notifications);
  });

  app.put("/api/notifications/:id/read", (req, res) => {
    db.prepare("UPDATE notifications SET isRead = 1 WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Stats (Admin)
  app.get("/api/admin/stats", (req, res) => {
    const totalStudents = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student'").get() as any;
    const pendingApprovals = db.prepare("SELECT COUNT(*) as count FROM achievements WHERE status = 'pending'").get() as any;
    const approvedAchievements = db.prepare("SELECT COUNT(*) as count FROM achievements WHERE status = 'approved'").get() as any;
    res.json({
      totalStudents: totalStudents.count,
      pendingApprovals: pendingApprovals.count,
      approvedAchievements: approvedAchievements.count
    });
  });

  // --- VITE MIDDLEWARE ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
