import type { Request, Response } from "express";
import * as interestService from "../services/interestService.js";
import type { CreateInterestInput } from "../types/domain.js";
import { createInterestSchema, routeIdSchema } from "../validators/registrationSchemas.js";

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
    const message = error instanceof Error ? error.message : "Erro ao registrar interesse";
    res.status(400).json({ message });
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
    const message = error instanceof Error ? error.message : "Erro ao listar interesses";
    res.status(404).json({ message });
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
