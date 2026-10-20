import { Router } from "express";
import { getSession, login, logout } from "../controllers/authController";
import authMiddleware from "../middlewares/authMiddleware";

const router = Router();
router.post("/login", login);
router.post("/logout", logout);
router.get("/session", authMiddleware, getSession);

export default router;
