import "dotenv/config";
import express from "express";
import cors from "cors";
import crypto from "crypto";
import pool from "./db.js";

const app = express();

// Hosts like Render sit behind a proxy; this makes req.ip the real visitor IP.
app.set("trust proxy", 1);

// When FRONTEND_URL is set (in production), only that site may call the API
// from a browser. Locally, any origin is allowed.
app.use(
  cors(process.env.FRONTEND_URL ? { origin: process.env.FRONTEND_URL } : {}),
);
app.use(express.json());

// ---- Admin password ----
// Creating, editing and deleting posts needs the ADMIN_PASSWORD from .env,
// sent as "Authorization: Bearer <password>". Reading posts is public.

const MAX_FAILED_ATTEMPTS = 10;
const LOCKOUT_MS = 15 * 60 * 1000;
const failedAttempts = new Map(); // ip -> { count, firstAt }

const isLockedOut = (ip) => {
  const entry = failedAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOCKOUT_MS) {
    failedAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
};

const recordFailure = (ip) => {
  const entry = failedAttempts.get(ip);
  if (!entry || Date.now() - entry.firstAt > LOCKOUT_MS) {
    failedAttempts.set(ip, { count: 1, firstAt: Date.now() });
  } else {
    entry.count += 1;
  }
};

// Compares in constant time so the password can't be guessed from timing.
const passwordMatches = (given) => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof given !== "string") return false;
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
};

const requireAdmin = (req, res, next) => {
  if (!process.env.ADMIN_PASSWORD) {
    console.error("ADMIN_PASSWORD is not set: refusing to change posts.");
    res.status(503).json({ error: "Editing is disabled on this server" });
    return;
  }
  if (isLockedOut(req.ip)) {
    res
      .status(429)
      .json({ error: "Too many wrong passwords. Try again in 15 minutes." });
    return;
  }
  const header = req.get("Authorization") ?? "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!passwordMatches(given)) {
    recordFailure(req.ip);
    res.status(401).json({ error: "Wrong password" });
    return;
  }
  failedAttempts.delete(req.ip);
  next();
};

// True if the id is a positive whole number (the only kind of id a post can have).
const isValidId = (id) => /^\d+$/.test(id) && Number(id) > 0;

// Returns an error message if title or content is missing or blank, otherwise null.
const validatePost = (body) => {
  const { title, content } = body ?? {};
  if (typeof title !== "string" || typeof content !== "string") {
    return "Title and content are required";
  }
  if (title.trim() === "" || content.trim() === "") {
    return "Title and content cannot be empty";
  }
  return null;
};

app.get("/", (req, res) => {
  res.send("Hello from backend");
});

// Lets the frontend check a password before showing the editing buttons.
app.post("/login", requireAdmin, (req, res) => {
  res.json({ ok: true });
});

app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM posts ORDER BY created_at DESC",
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error executing query:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/posts/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  try {
    const result = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error executing query:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/posts", requireAdmin, async (req, res) => {
  const error = validatePost(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }
  const { title, content } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO posts (title, content) VALUES ($1, $2) RETURNING *",
      [title.trim(), content.trim()],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error executing query:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.put("/posts/:id", requireAdmin, async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  const error = validatePost(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }
  const { title, content } = req.body;
  const updateQuery =
    "UPDATE posts SET title = $1, content = $2 WHERE id = $3 RETURNING *";
  try {
    const result = await pool.query(updateQuery, [
      title.trim(),
      content.trim(),
      id,
    ]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error executing query:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.delete("/posts/:id", requireAdmin, async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  try {
    const result = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    console.error("Error executing query:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Bad JSON in a request body: answer with a JSON error instead of an HTML page.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }
  next(err);
});

app.listen(process.env.PORT, () => {
  console.log("Server is running on port " + process.env.PORT);
});
