import type { Request, Response } from "express";
import * as authService from "../services/authService";
import type { LoginInput } from "../types/domain";

export async function login(req: Request<unknown, unknown, LoginInput>, res: Response): Promise<void> {
  try {
    const result = await authService.login(req.body);
    res.json({ message: "Login realizado com sucesso", ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao realizar login";
    res.status(401).json({ message });
  }
}
