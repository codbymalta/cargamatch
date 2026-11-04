import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import dispatcherRoutes from "./routes/dispatcherRoutes.js";
import driverRoutes from "./routes/driverRoutes.js";
import freightRoutes from "./routes/freightRoutes.js";
import interestRoutes from "./routes/interestRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import prisma from "./database/prismaClient.js";

const requiredEnvironmentVariables = ["DATABASE_URL", "JWT_SECRET"];

if (process.env.NODE_ENV === "production") {
  requiredEnvironmentVariables.push("FRONTEND_URL");
}

for (const variableName of requiredEnvironmentVariables) {
  if (!process.env[variableName]) {
    throw new Error(
      `A variável de ambiente ${variableName} precisa ser configurada.`,
    );
  }
}

const app = express();
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
const trustProxy = process.env.TRUST_PROXY;

if (trustProxy) {
  app.set(
    "trust proxy",
    /^\d+$/.test(trustProxy) ? Number(trustProxy) : trustProxy,
  );
}

const sensitiveRequestLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Muitas tentativas, aguarde 1 minuto antes de tentar novamente",
  },
});

const loginAttemptLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Muitas tentativas de login, aguarde 1 minuto antes de tentar novamente",
  },
});

app.use(helmet());
app.use(cors({ origin: frontendUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ message: "Servidor CargaMatch rodando", status: "OK" });
  } catch {
    res.status(503).json({
      message: "Serviço temporariamente indisponível.",
      status: "UNAVAILABLE",
    });
  }
});

app.use("/drivers", sensitiveRequestLimiter, driverRoutes);
app.use("/dispatchers", sensitiveRequestLimiter, dispatcherRoutes);
app.use("/auth/login", loginAttemptLimiter);
app.use("/auth", authRoutes);
app.use("/freights", freightRoutes);
app.use("/interests", interestRoutes);
app.use(errorMiddleware);

export default app;
