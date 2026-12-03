import "dotenv/config";

export const env = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
};

if (!env.jwtSecret) {
  throw new Error("JWT_SECRET is missing. Check your .env file.");
}