// app.js
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import path from "path"

const app = express();

app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("hello, the server is running");
// });
app.use(express.static(path.join(process.cwd(), "public")));


app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes); // /signup becomes /api/auth/signup
app.use("/api", userRoutes); // /me becomes /api/me

// no route matched: clean JSON instead of Express's HTML page
app.use((req, res) => {
  res
    .status(404)
    .json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// must be last
app.use(errorHandler);

export default app;
