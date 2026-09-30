import type { Request, Response } from "express";
import * as authService from "../services/authService";
import type { LoginInput } from "../types/domain";
import { loginSchema } from "../validators/registrationSchemas";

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

    res.json({
      message: "Login realizado com sucesso",
      ...result,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Erro ao realizar login";

    res.status(401).json({ message });
  }
}
