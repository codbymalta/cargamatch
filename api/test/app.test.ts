import jwt from "jsonwebtoken";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";

vi.mock("../src/database/prismaClient.js", () => ({
  default: {
    $queryRaw: vi.fn().mockResolvedValue([{ health: 1 }]),
  },
}));
import app from "../src/app.js";
import { sessionCookieName } from "../src/utils/sessionCookie.js";

function createSessionCookie(role: "motorista" | "despachante") {
  const token = jwt.sign(
    { id: 1, email: `${role}@teste.com`, role },
    process.env.JWT_SECRET as string,
  );

  return `${sessionCookieName}=${token}`;
}

describe("API", () => {
  it("returns the health status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "Servidor CargaMatch rodando",
      status: "OK",
    });
  });

  it("rejects malformed JSON", async () => {
    const response = await request(app)
      .post("/auth/login")
      .set("Content-Type", "application/json")
      .send("{");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "JSON inválido." });
  });

  it("rejects a login with invalid data", async () => {
    const response = await request(app).post("/auth/login").send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBeDefined();
  });

  it("rejects an unauthenticated session request", async () => {
    const response = await request(app).get("/auth/session");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: "Sessão não informada" });
  });

  it("returns the authenticated session from an HttpOnly cookie", async () => {
    const response = await request(app)
      .get("/auth/session")
      .set("Cookie", createSessionCookie("motorista"));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      user: { id: 1, email: "motorista@teste.com", role: "motorista" },
      role: "motorista",
    });
  });

  it("clears the session cookie on logout", async () => {
    const response = await request(app).post("/auth/logout");

    expect(response.status).toBe(204);
    expect(response.headers["set-cookie"]?.[0]).toContain(`${sessionCookieName}=`);
  });

  it("blocks a driver from dispatcher-only freight routes", async () => {
    const response = await request(app)
      .get("/freights/my")
      .set("Cookie", createSessionCookie("motorista"));

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      message: "Acesso negado para este tipo de usuário",
    });
  });

  it("blocks a dispatcher from driver-only freight routes", async () => {
    const response = await request(app)
      .get("/freights")
      .set("Cookie", createSessionCookie("despachante"));

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      message: "Acesso negado para este tipo de usuário",
    });
  });
});
