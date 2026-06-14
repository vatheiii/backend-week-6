//
//  This repository shall:
//  - Connect to the database (using the pool provided by the database.js)
// -  Perfrom the SQL querries to implement the bellow API
//
import { pool } from "../utils/database.js";

// Get all articles
export async function getArticles() {
    // TODO
     const [rows] = await pool.query(
    `SELECT a.id, a.title, a.content, a.category, j.name AS journalist
     FROM articles a
     JOIN journalist j ON a.journalist_id = j.id`
  );
  return rows;
}

// Get one article by ID
export async function getArticleById(id) {
    // TODO
 const [rows] = await pool.query(
    `SELECT a.id, a.title, a.content, a.category, a.journalist_id, j.name AS journalist
     FROM articles a
     JOIN journalist j ON a.journalist_id = j.id
     WHERE a.id = ?`,
    [id]
  );
  return rows[0];
}

// Create a new article
export async function createArticle(article) {
    // TODO
    const { title, content, category, journalist_id } = article;
    const [result] = await pool.query("INSERT INTO articles (title, content, category, journalist_id) VALUES (?, ?, ?)", [title, content, category, journalist_id]);
    return { id: result.insertId, title, content, category, journalist_id };
}

// Update an article by ID
export async function updateArticle(id, updatedData) {
    // TODO
    const { title, content, category, journalist_id } = updatedData;
    const [result] = await pool.query("UPDATE articles SET title = ?, content = ?, category = ?, journalist_id = ? WHERE id = ?", [title, content, category, journalist_id, id ]);
    return result.affectedRows > 0 ? { id, title, content, category, journalist_id } : null;
}

// Delete an article by ID
export async function deleteArticle(id) {
    // TODO
    const [result] = await pool.query("DELETE FROM articles WHERE id = ?", [id]);
    return result.affectedRows > 0;
}

//join 

//fecth articles joined journalist name 
export async function getArticleByIdWithJournalist(id) {
  const [rows] = await pool.query(
    `SELECT a.id, a.title, a.content, a.category, j.name AS journalist
     FROM articles a
     JOIN journalists j ON a.journalist_id = j.id
     WHERE a.id = ?`,
    [id]
  );
  return rows[0];
}

export async function getArticlesByJournalistId(journalistId) {
  const [rows] = await pool.query(
    `SELECT a.id, a.title, a.content, a.category, j.name AS journalist
     FROM articles a
     JOIN journalists j ON a.journalist_id = j.id
     WHERE j.id = ?`,
    [journalistId]
  );
  return rows;
}


