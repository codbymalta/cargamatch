import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import authRoutes from "./routes/authRoutes";
import dispatcherRoutes from "./routes/dispatcherRoutes";
import driverRoutes from "./routes/driverRoutes";
import freightRoutes from "./routes/freightRoutes";
import interestRoutes from "./routes/interestRoutes";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import errorMiddleware from "./middlewares/errorMiddleware";

const requiredEnvironmentVariables = [
  "DATABASE_URL",
  "JWT_SECRET",
] as const;

for (const variableName of requiredEnvironmentVariables) {
  if (!process.env[variableName]) {
    throw new Error(
      `A variável de ambiente ${variableName} precisa ser configurada.`,
    );
  }
}

const app = express();
const port = Number(process.env.PORT) || 3333;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

const sensitiveRequestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Muitas tentativas, aguarde 15 minutos antes de tentar novamente"
  }
})

app.use(helmet());
app.use(cors({ origin: frontendUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.json({ message: "Servidor CargaMatch rodando", status: "OK" });
});

app.use("/drivers", sensitiveRequestLimiter, driverRoutes);
app.use("/dispatchers", sensitiveRequestLimiter, dispatcherRoutes);
app.use("/auth", sensitiveRequestLimiter, authRoutes);
app.use("/freights", freightRoutes);
app.use("/interests", interestRoutes);
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
