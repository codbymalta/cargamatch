import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { AuthenticatedUser, UserRole } from "../types/domain.js";
import { sessionCookieName } from "../utils/sessionCookie.js";

function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies[sessionCookieName] as string | undefined;

  if (!token) {
    res.status(401).json({ message: "Sessão não informada" });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.status(500).json({ message: "JWT_SECRET não configurado" });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as AuthenticatedUser;
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role as UserRole };
    next();
  } catch {
    res.status(401).json({ message: "Sessão inválida ou expirada" });
  }
}

export default authMiddleware;
