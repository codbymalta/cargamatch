import type { Request, Response } from "express";
import * as dispatcherService from "../services/dispatcherService";
import type { CreateDispatcherInput } from "../types/domain";
import { createDispatcherSchema } from "../validators/registrationSchemas";
import { Prisma } from "@prisma/client";

export async function createDispatcher(
  req: Request<unknown, unknown, CreateDispatcherInput>,
  res: Response,
): Promise<void> {
  const validation = createDispatcherSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const dispatcher = await dispatcherService.createDispatcher(
      validation.data,
    );

    res.status(201).json({
      message: "Despachante cadastrado com sucesso",
      dispatcher,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const field = Array.isArray(error.meta?.target)
        ? error.meta.target[0]
        : undefined;

      const fieldLabels: Record<string, string> = {
        email: "e-mail",
        cnpj: "CNPJ",
      };

      res.status(409).json({
        message: `Já existe um despachante com este ${fieldLabels[field ?? ""] ?? "dado"
          }.`,
      });
      return;
    }
    const message =
      error instanceof Error
        ? error.message
        : "Erro ao cadastrar despachante";

    res.status(500).json({ message });
  }
}

export async function listDispatchers(_req: Request, res: Response): Promise<void> {
  try {
    res.json(await dispatcherService.listDispatchers());
  } catch {
    res.status(500).json({ message: "Erro ao listar despachantes" });
  }
}
