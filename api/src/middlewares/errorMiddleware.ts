
import type { ErrorRequestHandler } from "express";
import { AppError } from "../errors/AppError.js";

const errorMiddleware: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    console.error(error);

    if (error instanceof SyntaxError && "body" in error) {
        res.status(400).json({
            message: "JSON inválido.",
        });
        return;
    }

    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            message: error.message,
        });
        return;
    }

    res.status(500).json({
        message: "Erro interno do servidor.",
    });
};

export default errorMiddleware;
