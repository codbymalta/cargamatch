import type { Request, Response } from "express";
import { AppError } from "../errors/AppError.js";
import * as interestService from "../services/interestService.js";
import type { CreateInterestInput } from "../types/domain.js";
import { createInterestSchema, routeIdSchema } from "../validators/registrationSchemas.js";

function sendServiceError(res: Response, error: unknown): void {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Erro interno do servidor." });
}

export async function createInterest(req: Request<unknown, unknown, CreateInterestInput>, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }
  const validation = createInterestSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const interest = await interestService.createInterest(validation.data, req.user.id);
    res.status(201).json({ message: "Interesse registrado com sucesso", interest });
  } catch (error) {
    sendServiceError(res, error);
  }
}


export async function listInterestsByFreight(req: Request<{ id: string }>, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      message: "Usuário não autenticado",
    });
    return;


  }



  const paramsValidation = routeIdSchema.safeParse(req.params);

  if (!paramsValidation.success) {
    res.status(400).json({
      message:
        paramsValidation.error.issues[0]?.message ??
        "Identificador inválido.",
    });
    return;
  }
  try {
    res.json(await interestService.listInterestsByFreight(paramsValidation.data.id, req.user.id,),
    );
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function listMyInterests(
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
    const interests = await interestService.listInterestsByDriver(
      req.user.id,
    );

    res.json(interests);
  } catch {
    res.status(500).json({
      message: "Erro ao listar candidaturas do motorista",
    });
  }
}

export async function removeCancelledInterest(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }

  const paramsValidation = routeIdSchema.safeParse(req.params);

  if (!paramsValidation.success) {
    res.status(400).json({
      message: paramsValidation.error.issues[0]?.message ?? "Identificador inválido.",
    });
    return;
  }

  try {
    await interestService.removeCancelledInterest(
      paramsValidation.data.id,
      req.user.id,
    );

    res.json({ message: "Candidatura removida do histórico" });
  } catch (error) {
    sendServiceError(res, error);
  }
}
