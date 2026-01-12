import { Router } from "express";
import { db } from "../db";

const router = Router();

/**
 * Create item
 */
router.post("/", (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });

  const stmt = db.prepare(
    "INSERT INTO items (name, description, createdAt) VALUES (?, ?, ?)"
  );

  const result = stmt.run(name, description, new Date().toISOString());
  res.status(201).json({ id: result.lastInsertRowid });
});

/**
 * List items (with filter)
 */
router.get("/", (req, res) => {
  const { name } = req.query;

  let rows;
  if (name) {
    rows = db
      .prepare("SELECT * FROM items WHERE name LIKE ?")
      .all(`%${name}%`);
  } else {
    rows = db.prepare("SELECT * FROM items").all();
  }

  res.json(rows);
});

/**
 * Get item by id
 */
router.get("/:id", (req, res) => {
  const item = db
    .prepare("SELECT * FROM items WHERE id = ?")
    .get(req.params.id);

  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

/**
 * Update item
 */
router.put("/:id", (req, res) => {
  const { name, description } = req.body;

  const stmt = db.prepare(
    "UPDATE items SET name = ?, description = ? WHERE id = ?"
  );

  const result = stmt.run(name, description, req.params.id);
  if (result.changes === 0)
    return res.status(404).json({ error: "Not found" });

  res.json({ success: true });
});

/**
 * Delete item
 */
router.delete("/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM items WHERE id = ?")
    .run(req.params.id);

  if (result.changes === 0)
    return res.status(404).json({ error: "Not found" });

  res.json({ success: true });
});

export default router;
