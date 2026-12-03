// services/auth.service.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import * as userModel from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

export async function signup(name, email, password) {
  const existing = await userModel.findByEmail(email);
  if (existing) throw new ApiError(409, "Email already in use");

  const hashedPassword = await bcrypt.hash(password, 10);
  const id = await userModel.create(name, email, hashedPassword);

  return { id, name, email };
}

export async function login(email, password) {
  const user = await userModel.findByEmail(email);
  const passwordMatches =
    user && (await bcrypt.compare(password, user.password));

  if (!passwordMatches) throw new ApiError(401, "Invalid email or password");

  const token = jwt.sign({ sub: user.id }, env.jwtSecret, {
    expiresIn: "1h",
  });

  return { token, user: { id: user.id, name: user.name, email: user.email } };
}
