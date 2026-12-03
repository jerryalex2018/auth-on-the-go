// controllers/auth.controller.js
import * as authService from "../services/auth.service.js";
import * as userModel from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

export async function signup(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email and password are required");
  }
  if (password.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters");
  }

  const user = await authService.signup(name, email, password);
  res.status(201).json({ message: "User created", user });
}

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const result = await authService.login(email, password);
  res.json({ message: "Login successful", ...result });
}

export async function me(req, res) {
  const user = await userModel.findById(req.userId);

  if (!user) throw new ApiError(404, "User not found");

  res.json({ user });
}
