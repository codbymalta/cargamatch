
import type { ErrorRequestHandler } from "express";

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

    res.status(500).json({
        message: "Erro interno do servidor.",
    });
};

export default errorMiddleware;
