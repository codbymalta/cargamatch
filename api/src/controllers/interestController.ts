import type { Request, Response } from "express";
import * as interestService from "../services/interestService";
import type { CreateInterestInput } from "../types/domain";

export async function createInterest(req: Request<unknown, unknown, CreateInterestInput>, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }

  try {
    const interest = await interestService.createInterest(req.body, req.user.id);
    res.status(201).json({ message: "Interesse registrado com sucesso", interest });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao registrar interesse";
    res.status(400).json({ message });
  }
}

export async function listInterests(_req: Request, res: Response): Promise<void> {
  try {
    res.json(await interestService.listInterests());
  } catch {
    res.status(500).json({ message: "Erro ao listar interesses" });
  }
}

export async function listInterestsByFreight(req: Request<{ id: string }>, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }
  try {
    res.json(await interestService.listInterestsByFreight(Number(req.params.id), req.user.id,),
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao listar interesses";
    res.status(404).json({ message });
  }
}
