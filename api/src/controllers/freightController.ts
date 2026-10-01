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
    const freights = await freightService.listOpenFreights();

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

export async function confirmFreight(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freight = await freightService.confirmFreight(
      Number(req.params.id),
      req.user.id,
    );

    res.json({
      message: "Frete confirmado com sucesso",
      freight,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Erro ao confirmar frete";

    res.status(400).json({
      message,
    });
  }
}

export async function rejectFreight(
  req: Request<{ id: string }>,
  res: Response,

): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freight = await freightService.rejectFreight(
      Number(req.params.id),
      req.user.id,
    );

    res.json({
      message: "Frete recusado. Ele está disponível para nova seleção.",
      freight,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao recusar frete";

    res.status(400).json({
      message,
    });
  }
}

export async function listMyFreights(
  req: Request,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freights = await freightService.listFreightsByDispatcher(
      req.user.id,
    );

    res.json(freights);
  } catch {
    res.status(500).json({
      message: "Erro ao listar seus fretes",
    });
  }
}

export async function listAssignedFreights(
  req: Request,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;
  }

  try {
    const freights = await freightService.listFreightByDriver(req.user.id);

    res.json(freights);

  } catch {
    res.status(500).json({
      message: "Erro ao listar fretes do motorista"
    });

  }

}