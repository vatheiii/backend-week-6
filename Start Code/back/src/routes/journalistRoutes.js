import { Router } from "express";
import { pool } from "../utils/database.js";

const journalistRouter = Router();

// GET /api/journalists
journalistRouter.get("/journalist", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM journalists");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/journalists/:id/articles
journalistRouter.get("/journalist/:id/articles", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.title, a.content, a.category, j.name AS journalist
       FROM articles a
       JOIN journalists j ON a.journalist_id = j.id
       WHERE j.id = ?`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default journalistRouter;