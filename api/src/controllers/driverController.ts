import type { Request, Response } from "express";
import * as driverService from "../services/driverService";
import type { CreateDriverInput } from "../types/domain";
import { createDriverSchema } from "../validators/registrationSchemas";
import { Prisma } from "@prisma/client";


export async function createDriver(
  req: Request<unknown, unknown, CreateDriverInput>,
  res: Response,
): Promise<void> {
  const validation = createDriverSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const driver = await driverService.createDriver(validation.data);

    res.status(201).json({
      message: "Motorista cadastrado com sucesso",
      driver,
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
        cnh: "CNH",
        plate: "placa",
        renavam: "RENAVAM",
      };

      res.status(409).json({
        message: `Já existe um motorista com este ${fieldLabels[field ?? ""] ?? "dado"
          }.`,
      });
      return;
    }
    const message =
      error instanceof Error
        ? error.message
        : "Erro ao cadastrar motorista";

    res.status(500).json({ message });
  }
}
export async function listDrivers(_req: Request, res: Response): Promise<void> {
  try {
    res.json(await driverService.listDrivers());
  } catch {
    res.status(500).json({ message: "Erro ao listar motoristas" });
  }
}
