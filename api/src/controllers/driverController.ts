import type { Request, Response } from "express";
import * as driverService from "../services/driverService";
import type { CreateDriverInput } from "../types/domain";

export async function createDriver(req: Request<unknown, unknown, CreateDriverInput>, res: Response): Promise<void> {
  try {
    const driver = await driverService.createDriver(req.body);
    res.status(201).json({ message: "Motorista cadastrado com sucesso", driver });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao cadastrar motorista";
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
