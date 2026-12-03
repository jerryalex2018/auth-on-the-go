// routes/user.routes.js
import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import * as authController from "../controllers/auth.controller.js";

const router = Router();

router.get("/me", requireAuth, authController.me);

export default router;
