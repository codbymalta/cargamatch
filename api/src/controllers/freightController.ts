import type { Request, Response } from "express";
import { AppError } from "../errors/AppError.js";
import * as freightService from "../services/freightService.js";
import { createFreightSchema, routeIdSchema, selectDriverSchema, updateFreightSchema } from "../validators/registrationSchemas.js";
import type {
  CreateFreightInput,
  SelectDriverInput,
  UpdateFreightInput,
} from "../types/domain.js";

function sendServiceError(res: Response, error: unknown): void {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Erro interno do servidor." });
}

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

  const validation = createFreightSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });

    return;
  }

  try {
    const freight = await freightService.createFreight(
      validation.data,
      req.user.id,
    );

    res.status(201).json({
      message: "Frete cadastrado com sucesso",
      freight,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erro interno do servidor.",
    });
  }
}

export async function updateFreight(
  req: Request<{ id: string }, unknown, UpdateFreightInput>,
  res: Response,
): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }

  const paramsValidation = routeIdSchema.safeParse(req.params);
  const validation = updateFreightSchema.safeParse(req.body);

  if (!paramsValidation.success || !validation.success) {
    res.status(400).json({
      message: !paramsValidation.success
        ? paramsValidation.error.issues[0]?.message ?? "Identificador inválido."
        : validation.error!.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const freight = await freightService.updateFreight(
      paramsValidation.data.id,
      validation.data,
      req.user.id,
    );

    res.json({ message: "Frete atualizado com sucesso", freight });
  } catch (error) {
    sendServiceError(res, error);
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

  const paramsValidation = routeIdSchema.safeParse(req.params);

  if (!paramsValidation.success) {
    res.status(400).json({
      message: paramsValidation.error.issues[0]?.message ?? "Identificador inválido.",
    });
    return;
  }


  const validation = selectDriverSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: validation.error.issues[0]?.message ?? "Dados inválidos.",
    });
    return;
  }

  try {
    const freight = await freightService.selectDriver(
      paramsValidation.data.id,
      validation.data,
      req.user.id,
    );

    res.json({
      message: "Motorista selecionado com sucesso",
      freight,
    });
  } catch (error) {
    sendServiceError(res, error);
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
    const freight = await freightService.confirmFreight(
      paramsValidation.data.id,
      req.user.id,
    );

    res.json({
      message: "Frete confirmado com sucesso",
      freight,
    });
  } catch (error) {
    sendServiceError(res, error);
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
    const freight = await freightService.rejectFreight(
      paramsValidation.data.id,
      req.user.id,
    );

    res.json({
      message: "Frete recusado. Ele está disponível para nova seleção.",
      freight,
    });
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function completeFreight(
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
      message:
        paramsValidation.error.issues[0]?.message ??
        "Identificador inválido.",
    });
    return;
  }

  try {
    const freight = await freightService.completeFreight(
      paramsValidation.data.id,
      req.user.id,
    );

    res.json({ message: "Entrega finalizada com sucesso", freight });
  } catch (error) {
    sendServiceError(res, error);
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
