import "dotenv/config";
import crypto from "node:crypto";
import { promisify } from "node:util";
import express, { NextFunction, Request, Response } from "express";
import mysql, { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const scryptAsync = promisify(crypto.scrypt);
const PORT = Number(process.env.PORT ?? 3000);
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const ALLOWED_ROLES = new Set(["Admin", "Creator", "Guide", "Enthusiast"]);
const MYSQL_HOST = process.env.MYSQL_HOST ?? "127.0.0.1";
const MYSQL_PORT = Number(process.env.MYSQL_PORT ?? 3306);
const MYSQL_USER = process.env.MYSQL_USER ?? "root";
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD ?? "";
const MYSQL_DATABASE = (process.env.MYSQL_DATABASE ?? "bharat_heritage").replace(/`/g, "");

type SafeUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

type UserRow = RowDataPacket & {
  id: number;
  name: string;
  email: string;
  role: string;
  password_hash: string;
  created_at: string | Date;
};

type CommentRow = RowDataPacket & {
  id: number;
  user_id: number;
  content: string;
  likes: number;
  created_at: string | Date;
  user_name: string;
  user_role: string;
};

type SessionRow = RowDataPacket & {
  session_id: number;
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string | Date;
};

type AuthedRequest = Request & {
  auth?: {
    sessionId: number;
    user: SafeUser;
  };
};

const pool = mysql.createPool({
  host: MYSQL_HOST,
  port: MYSQL_PORT,
  user: MYSQL_USER,
  password: MYSQL_PASSWORD,
  database: MYSQL_DATABASE,
  connectionLimit: 10,
  waitForConnections: true,
});

function toIsoString(value: string | Date) {
  return (value instanceof Date ? value : new Date(value)).toISOString();
}

function mapUser(row: Pick<UserRow, "id" | "name" | "email" | "role" | "created_at">): SafeUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: toIsoString(row.created_at),
  };
}

function mapComment(row: CommentRow) {
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    userRole: row.user_role,
    content: row.content,
    likes: row.likes,
    createdAt: toIsoString(row.created_at),
  };
}

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function createToken() {
  return crypto.randomBytes(32).toString("hex");
}

async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString("hex")}`;
}

async function verifyPassword(password: string, storedHash: string) {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) {
    return false;
  }

  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  const storedBuffer = Buffer.from(key, "hex");

  if (storedBuffer.length !== derivedKey.length) {
    return false;
  }

  return crypto.timingSafeEqual(storedBuffer, derivedKey);
}

function getBearerToken(headerValue?: string) {
  if (!headerValue?.startsWith("Bearer ")) {
    return null;
  }

  return headerValue.slice("Bearer ".length).trim();
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function createSession(userId: number) {
  const token = createToken();
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await pool.query(
    "INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)",
    [userId, tokenHash, expiresAt],
  );

  return token;
}

async function getSessionUser(rawToken: string) {
  const tokenHash = hashToken(rawToken);
  const [rows] = await pool.query<SessionRow[]>(
    `
      SELECT
        s.id AS session_id,
        u.id,
        u.name,
        u.email,
        u.role,
        u.created_at
      FROM sessions s
      INNER JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()
      LIMIT 1
    `,
    [tokenHash],
  );

  if (!rows.length) {
    return null;
  }

  return {
    sessionId: rows[0].session_id,
    user: mapUser(rows[0]),
  };
}

async function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const token = getBearerToken(req.headers.authorization);
    if (!token) {
      res.status(401).json({ message: "Authentication required." });
      return;
    }

    const session = await getSessionUser(token);
    if (!session) {
      res.status(401).json({ message: "Session expired. Please log in again." });
      return;
    }

    req.auth = session;
    next();
  } catch (error) {
    next(error);
  }
}

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('Admin', 'Creator', 'Guide', 'Enthusiast') NOT NULL DEFAULT 'Enthusiast',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS comments (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      content TEXT NOT NULL,
      likes INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_comments_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      token_hash CHAR(64) NOT NULL UNIQUE,
      expires_at DATETIME NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_sessions_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
    )
  `);
}

async function ensureDatabaseExists() {
  const connection = await mysql.createConnection({
    host: MYSQL_HOST,
    port: MYSQL_PORT,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${MYSQL_DATABASE}\``);
  await connection.end();
}

async function startServer() {
  const app = express();
  await ensureDatabaseExists();
  await ensureSchema();
  app.use(express.json());

  // API routes
  app.get("/api/health", async (_req, res, next) => {
    try {
      await pool.query("SELECT 1");
      res.json({ status: "ok", message: "Bharat Heritage API and MySQL are running" });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/auth/register", async (req, res, next) => {
    try {
      const name = String(req.body?.name ?? "").trim();
      const email = String(req.body?.email ?? "").trim().toLowerCase();
      const password = String(req.body?.password ?? "");
      const requestedRole = String(req.body?.role ?? "Enthusiast").trim();
      const role = ALLOWED_ROLES.has(requestedRole) ? requestedRole : "Enthusiast";

      if (!name || !isValidEmail(email) || password.length < 6) {
        res.status(400).json({ message: "Enter a valid name, email, and password with at least 6 characters." });
        return;
      }

      const passwordHash = await hashPassword(password);
      const [result] = await pool.query<ResultSetHeader>(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
        [name, email, passwordHash, role],
      );

      const [rows] = await pool.query<UserRow[]>(
        "SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1",
        [result.insertId],
      );

      const token = await createSession(result.insertId);
      res.status(201).json({ token, user: mapUser(rows[0]) });
    } catch (error: any) {
      if (error?.code === "ER_DUP_ENTRY") {
        res.status(409).json({ message: "An account with this email already exists." });
        return;
      }

      next(error);
    }
  });

  app.post("/api/auth/login", async (req, res, next) => {
    try {
      const email = String(req.body?.email ?? "").trim().toLowerCase();
      const password = String(req.body?.password ?? "");

      if (!isValidEmail(email) || !password) {
        res.status(400).json({ message: "Enter your email and password." });
        return;
      }

      const [rows] = await pool.query<UserRow[]>(
        "SELECT id, name, email, role, password_hash, created_at FROM users WHERE email = ? LIMIT 1",
        [email],
      );

      if (!rows.length || !(await verifyPassword(password, rows[0].password_hash))) {
        res.status(401).json({ message: "Invalid email or password." });
        return;
      }

      const token = await createSession(rows[0].id);
      res.json({ token, user: mapUser(rows[0]) });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/auth/me", requireAuth, async (req: AuthedRequest, res) => {
    res.json(req.auth?.user ?? null);
  });

  app.post("/api/auth/logout", requireAuth, async (req: AuthedRequest, res, next) => {
    try {
      await pool.query("DELETE FROM sessions WHERE id = ?", [req.auth?.sessionId]);
      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/comments", async (_req, res, next) => {
    try {
      const [rows] = await pool.query<CommentRow[]>(
        `
          SELECT
            c.id,
            c.user_id,
            c.content,
            c.likes,
            c.created_at,
            u.name AS user_name,
            u.role AS user_role
          FROM comments c
          INNER JOIN users u ON u.id = c.user_id
          ORDER BY c.created_at DESC
          LIMIT 50
        `,
      );

      res.json(rows.map(mapComment));
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/comments", requireAuth, async (req: AuthedRequest, res, next) => {
    try {
      const content = String(req.body?.content ?? "").trim();
      if (!content) {
        res.status(400).json({ message: "Post content cannot be empty." });
        return;
      }

      const [result] = await pool.query<ResultSetHeader>(
        "INSERT INTO comments (user_id, content) VALUES (?, ?)",
        [req.auth!.user.id, content],
      );

      const [rows] = await pool.query<CommentRow[]>(
        `
          SELECT
            c.id,
            c.user_id,
            c.content,
            c.likes,
            c.created_at,
            u.name AS user_name,
            u.role AS user_role
          FROM comments c
          INNER JOIN users u ON u.id = c.user_id
          WHERE c.id = ?
          LIMIT 1
        `,
        [result.insertId],
      );

      res.status(201).json(mapComment(rows[0]));
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/comments/:id/like", requireAuth, async (req, res, next) => {
    try {
      const commentId = Number(req.params.id);
      if (!Number.isInteger(commentId) || commentId <= 0) {
        res.status(400).json({ message: "Invalid post id." });
        return;
      }

      const [result] = await pool.query<ResultSetHeader>(
        "UPDATE comments SET likes = likes + 1 WHERE id = ?",
        [commentId],
      );

      if (!result.affectedRows) {
        res.status(404).json({ message: "Post not found." });
        return;
      }

      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error("API Error:", error);
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    res.status(500).json({ message });
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
