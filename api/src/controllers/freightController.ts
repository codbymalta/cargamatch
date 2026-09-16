import type { Request, Response } from "express";
import * as freightService from "../services/freightService";
import type { CreateFreightInput } from "../types/domain";

export async function createFreight(req: Request<unknown, unknown, CreateFreightInput>, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }

  try {
    const freight = await freightService.createFreight(req.body, req.user.id);
    res.status(201).json({ message: "Frete cadastrado com sucesso", freight });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao cadastrar frete";
    res.status(500).json({ message });
  }
}

export async function listFreights(_req: Request, res: Response): Promise<void> {
  try {
    res.json(await freightService.listFreights());
  } catch {
    res.status(500).json({ message: "Erro ao listar fretes" });
  }
}
