// models/user.model.js
import { pool } from "../config/db.js";

// Returns the user (including password hash) or undefined
export async function findByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, name, email, password FROM users WHERE email = ?",
    [email],
  );
  return rows[0];
}

// Returns the user without the password, or undefined
export async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id],
  );
  return rows[0];
}

// Saves a new user and returns the new id
export async function create(name, email, hashedPassword) {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
  );
  return result.insertId;
}
