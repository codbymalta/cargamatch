import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("A variável DATABASE_URL precisa ser configurada.");
}

const connectionUrl = new URL(databaseUrl);
const certificateBase64 = process.env.DATABASE_SSL_CA_BASE64;
const certificate = certificateBase64
  ? Buffer.from(certificateBase64, "base64").toString("utf-8")
  : undefined;

if (process.env.NODE_ENV === "production" && !certificate) {
  throw new Error(
    "A variável DATABASE_SSL_CA_BASE64 precisa ser configurada em produção.",
  );
}

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb({
    host: connectionUrl.hostname,
    port: Number(connectionUrl.port || 3306),
    user: decodeURIComponent(connectionUrl.username),
    password: decodeURIComponent(connectionUrl.password),
    database: decodeURIComponent(connectionUrl.pathname.slice(1)),
    connectionLimit: Number(process.env.DATABASE_CONNECTION_LIMIT || 3),
    ssl: certificate ? { ca: certificate } : undefined,
  }),
});

export default prisma;
