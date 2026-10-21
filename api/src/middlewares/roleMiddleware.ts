import type { NextFunction, Request, Response } from "express";
import type { UserRole } from "../types/domain.js";

function roleMiddleware(allowedRole: UserRole) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "Usuário não autenticado" });
      return;
    }

    if (req.user.role !== allowedRole) {
      res.status(403).json({ message: "Acesso negado para este tipo de usuário" });
      return;
    }

    next();
  };
}

export default roleMiddleware;
