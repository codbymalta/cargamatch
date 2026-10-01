import "dotenv/config";
import cors from "cors";
import express from "express";
import authRoutes from "./routes/authRoutes";
import dispatcherRoutes from "./routes/dispatcherRoutes";
import driverRoutes from "./routes/driverRoutes";
import freightRoutes from "./routes/freightRoutes";
import interestRoutes from "./routes/interestRoutes";

const app = express();
const port = Number(process.env.PORT) || 3333;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ message: "Servidor CargaMatch rodando", status: "OK" });
});

app.use("/drivers", driverRoutes);
app.use("/dispatchers", dispatcherRoutes);
app.use("/auth", authRoutes);
app.use("/freights", freightRoutes);
app.use("/interests", interestRoutes);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
