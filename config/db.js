// config/db.js
import mysql from "mysql2/promise";
import { env } from "./env.js";

export const pool = mysql.createPool({
  host: env.db.host,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  connectionLimit: 10,
});

// Check the connection once when the server starts
pool
  .query("SELECT 1")
  .then(() => console.log("Db connected"))
  .catch((err) => console.error("Database connection failed:", err.message));
