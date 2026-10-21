import { Router } from "express";
import { getSession, login, logout } from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();
router.post("/login", login);
router.post("/logout", logout);
router.get("/session", authMiddleware, getSession);

export default router;
