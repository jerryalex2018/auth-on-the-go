// middlewares/error.middleware.js
import { ApiError } from "../utils/ApiError.js";

export function errorHandler(err, req, res, next) {
  // Our own errors carry a status and a safe message
  if (err instanceof ApiError) {
    return res.status(err.status).json({ message: err.message });
  }

  // Malformed JSON in the request body (like the error you just hit)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  // Anything else is a bug: log it, hide the details from the client
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
}
