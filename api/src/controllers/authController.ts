import type { Request, Response } from "express";
import * as authService from "../services/authService.js";
import type { LoginInput } from "../types/domain.js";
import { loginSchema } from "../validators/registrationSchemas.js";
import {
  clearSessionCookieOptions,
  sessionCookieName,
  sessionCookieOptions,
} from "../utils/sessionCookie.js";
import { AppError } from "../errors/AppError.js";

export async function login(
  req: Request<unknown, unknown, LoginInput>,
  res: Response,
): Promise<void> {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const result = await authService.login(validation.data);

    res.cookie(sessionCookieName, result.token, sessionCookieOptions);

    res.json({
      message: "Login realizado com sucesso",
      user: result.user,
      role: result.role,
    });
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 401) {
      res.status(401).json({
        message: "Email, senha ou perfil inválidos",
      });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Erro interno do servidor." });
  }
}

export function logout(_req: Request, res: Response): void {
  res.clearCookie(sessionCookieName, clearSessionCookieOptions);
  res.status(204).send();
}

export function getSession(req: Request, res: Response): void {
  res.json({
    user: req.user,
    role: req.user?.role,
  });
}
