import type { Request, Response } from "express";
import * as freightService from "../services/freightService";
import type {
  CreateFreightInput,
  SelectDriverInput,
} from "../types/domain";

export async function createFreight(
  req: Request<unknown, unknown, CreateFreightInput>,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freight = await freightService.createFreight(
      req.body,
      req.user.id,
    );

    res.status(201).json({
      message: "Frete cadastrado com sucesso",
      freight,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao cadastrar frete";

    res.status(500).json({
      message,
    });
  }
}

export async function listFreights(
  _req: Request,
  res: Response,
): Promise<void> {
  try {
    const freights = await freightService.listFreights();

    res.json(freights);
  } catch {
    res.status(500).json({
      message: "Erro ao listar fretes",
    });
  }
}

export async function selectDriver(
  req: Request<{ id: string }, unknown, SelectDriverInput>,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freight = await freightService.selectDriver(
      Number(req.params.id),
      req.body,
      req.user.id,
    );

    res.json({
      message: "Motorista selecionado com sucesso",
      freight,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Erro ao selecionar motorista";

    res.status(400).json({
      message,
    });
  }
}