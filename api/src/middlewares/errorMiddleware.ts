
import type { ErrorRequestHandler } from "express";

const errorMiddleware: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    console.error(error);

    res.status(500).json({
        message: "Erro interno do servidor.",
    });
};

export default errorMiddleware;