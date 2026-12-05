import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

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

app.post("/posts", async (req, res) => {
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

app.put("/posts/:id", async (req, res) => {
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

app.delete("/posts/:id", async (req, res) => {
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
