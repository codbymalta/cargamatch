import type { Request, Response } from "express";
import * as dispatcherService from "../services/dispatcherService";
import type { CreateDispatcherInput } from "../types/domain";

export async function createDispatcher(req: Request<unknown, unknown, CreateDispatcherInput>, res: Response): Promise<void> {
  try {
    const dispatcher = await dispatcherService.createDispatcher(req.body);
    res.status(201).json({ message: "Despachante cadastrado com sucesso", dispatcher });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao cadastrar despachante";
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
