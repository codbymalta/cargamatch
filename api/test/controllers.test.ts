import type { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppError } from "../src/errors/AppError.js";

const authServiceMock = vi.hoisted(() => ({ login: vi.fn() }));
const driverServiceMock = vi.hoisted(() => ({ createDriver: vi.fn() }));
const dispatcherServiceMock = vi.hoisted(() => ({ createDispatcher: vi.fn() }));
const interestServiceMock = vi.hoisted(() => ({
  createInterest: vi.fn(),
  listInterestsByDriver: vi.fn(),
  listInterestsByFreight: vi.fn(),
  removeCancelledInterest: vi.fn(),
}));

vi.mock("../src/services/authService.js", () => authServiceMock);
vi.mock("../src/services/driverService.js", () => driverServiceMock);
vi.mock("../src/services/dispatcherService.js", () => dispatcherServiceMock);
vi.mock("../src/services/interestService.js", () => interestServiceMock);

import { login } from "../src/controllers/authController.js";
import { createDispatcher } from "../src/controllers/dispatcherController.js";
import { createDriver } from "../src/controllers/driverController.js";
import {
  createInterest,
  listInterestsByFreight,
  listMyInterests,
  removeCancelledInterest,
} from "../src/controllers/interestController.js";

function createResponse() {
  const response = {
    clearCookie: vi.fn(),
    cookie: vi.fn(),
    json: vi.fn(),
    send: vi.fn(),
    status: vi.fn(),
  };
  response.status.mockReturnValue(response);
  return response as unknown as Response;
}

const driverData = {
  name: "Ana Silva",
  cnh: "12345678901",
  email: "ana@teste.com",
  password: "senha-segura",
  city: "Rio Grande",
  truckType: "Truck",
  plate: "ABC1D23",
  renavam: "12345678901",
  capacity: 20,
};

describe("account controllers", () => {
  beforeEach(() => vi.resetAllMocks());

  it("sets a HttpOnly session cookie after a valid login", async () => {
    const response = createResponse();
    authServiceMock.login.mockResolvedValue({
      token: "signed-token",
      user: { id: 1, email: "ana@teste.com" },
      role: "motorista",
    });

    await login(
      { body: { email: "ana@teste.com", password: "senha-segura", role: "motorista" } } as Request,
      response,
    );

    expect(response.cookie).toHaveBeenCalledWith("cargamatch_session", "signed-token", expect.any(Object));
    expect(response.json).toHaveBeenCalledWith(
      expect.not.objectContaining({ token: expect.anything() }),
    );
  });

  it("returns unauthorized when authentication fails", async () => {
    const response = createResponse();
    authServiceMock.login.mockRejectedValue(
      new AppError("Email, senha ou perfil inválidos", 401),
    );

    await login(
      { body: { email: "ana@teste.com", password: "senha-segura", role: "motorista" } } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(401);
    expect(response.json).toHaveBeenCalledWith({
      message: "Email, senha ou perfil inválidos",
    });
  });

  it("returns a sanitized server error when authentication fails unexpectedly", async () => {
    const response = createResponse();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    authServiceMock.login.mockRejectedValue(new Error("Database unavailable"));

    await login(
      { body: { email: "ana@teste.com", password: "senha-segura", role: "motorista" } } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro interno do servidor." });
    consoleError.mockRestore();
  });

  it("creates a valid driver account", async () => {
    const response = createResponse();
    driverServiceMock.createDriver.mockResolvedValue({ id: 1, name: "Ana Silva" });

    await createDriver({ body: driverData } as Request, response);

    expect(response.status).toHaveBeenCalledWith(201);
    expect(driverServiceMock.createDriver).toHaveBeenCalledWith(expect.objectContaining(driverData));
  });

  it("rejects an invalid driver registration before calling the service", async () => {
    const response = createResponse();

    await createDriver({ body: {} } as Request, response);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(driverServiceMock.createDriver).not.toHaveBeenCalled();
  });

  it("returns a sanitized error when driver registration fails unexpectedly", async () => {
    const response = createResponse();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    driverServiceMock.createDriver.mockRejectedValue(new Error("Database unavailable"));

    await createDriver({ body: driverData } as Request, response);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro interno do servidor." });
    consoleError.mockRestore();
  });

  it("creates a valid dispatcher account", async () => {
    const response = createResponse();
    const data = {
      companyName: "Carga Match",
      cnpj: "12345678000190",
      email: "empresa@teste.com",
      password: "senha-segura",
      phone: "53999999999",
    };
    dispatcherServiceMock.createDispatcher.mockResolvedValue({ id: 2, companyName: data.companyName });

    await createDispatcher({ body: data } as Request, response);

    expect(response.status).toHaveBeenCalledWith(201);
    expect(dispatcherServiceMock.createDispatcher).toHaveBeenCalledWith(expect.objectContaining(data));
  });

  it("rejects invalid dispatcher data before calling the service", async () => {
    const response = createResponse();

    await createDispatcher({ body: {} } as Request, response);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(dispatcherServiceMock.createDispatcher).not.toHaveBeenCalled();
  });

  it("returns a sanitized error when dispatcher registration fails unexpectedly", async () => {
    const response = createResponse();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    dispatcherServiceMock.createDispatcher.mockRejectedValue(new Error("Database unavailable"));

    await createDispatcher(
      {
        body: {
          companyName: "Carga Match",
          cnpj: "12345678000190",
          email: "empresa@teste.com",
          password: "senha-segura",
          phone: "53999999999",
        },
      } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro interno do servidor." });
    consoleError.mockRestore();
  });
});

describe("interest controllers", () => {
  beforeEach(() => vi.resetAllMocks());

  it("registers a driver interest for a valid freight", async () => {
    const response = createResponse();
    interestServiceMock.createInterest.mockResolvedValue({ id: 1, freightId: 10, driverId: 30 });

    await createInterest(
      { user: { id: 30 }, body: { freightId: 10 } } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(201);
    expect(interestServiceMock.createInterest).toHaveBeenCalledWith({ freightId: 10 }, 30);
  });

  it("rejects interest registration without authentication", async () => {
    const response = createResponse();

    await createInterest({ body: { freightId: 10 } } as Request, response);

    expect(response.status).toHaveBeenCalledWith(401);
    expect(interestServiceMock.createInterest).not.toHaveBeenCalled();
  });

  it("returns a known business error when registering interest", async () => {
    const response = createResponse();
    interestServiceMock.createInterest.mockRejectedValue(
      new AppError("Motorista já demonstrou interesse neste frete", 409),
    );

    await createInterest(
      { user: { id: 30 }, body: { freightId: 10 } } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({
      message: "Motorista já demonstrou interesse neste frete",
    });
  });

  it("lists candidates for the dispatcher freight", async () => {
    const response = createResponse();
    interestServiceMock.listInterestsByFreight.mockResolvedValue({ freight: { id: 10 }, interests: [] });

    await listInterestsByFreight(
      { user: { id: 20 }, params: { id: "10" } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(interestServiceMock.listInterestsByFreight).toHaveBeenCalledWith(10, 20);
    expect(response.json).toHaveBeenCalledWith({ freight: { id: 10 }, interests: [] });
  });

  it("rejects invalid freight identifiers when listing candidates", async () => {
    const response = createResponse();

    await listInterestsByFreight(
      { user: { id: 20 }, params: { id: "invalid" } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(400);
    expect(interestServiceMock.listInterestsByFreight).not.toHaveBeenCalled();
  });

  it("does not expose an unexpected error when listing candidates", async () => {
    const response = createResponse();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    interestServiceMock.listInterestsByFreight.mockRejectedValue(
      new Error("Database unavailable"),
    );

    await listInterestsByFreight(
      { user: { id: 20 }, params: { id: "10" } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({
      message: "Erro interno do servidor.",
    });
    consoleError.mockRestore();
  });

  it("lists the authenticated driver's applications", async () => {
    const response = createResponse();
    interestServiceMock.listInterestsByDriver.mockResolvedValue([{ id: 1 }]);

    await listMyInterests({ user: { id: 30 } } as Request, response);

    expect(interestServiceMock.listInterestsByDriver).toHaveBeenCalledWith(30);
    expect(response.json).toHaveBeenCalledWith([{ id: 1 }]);
  });

  it("returns an internal error when applications cannot be listed", async () => {
    const response = createResponse();
    interestServiceMock.listInterestsByDriver.mockRejectedValue(new Error("Database unavailable"));

    await listMyInterests({ user: { id: 30 } } as Request, response);

    expect(response.status).toHaveBeenCalledWith(500);
  });

  it("removes a cancelled application owned by the authenticated driver", async () => {
    const response = createResponse();
    interestServiceMock.removeCancelledInterest.mockResolvedValue(undefined);

    await removeCancelledInterest(
      { user: { id: 30 }, params: { id: "10" } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(interestServiceMock.removeCancelledInterest).toHaveBeenCalledWith(10, 30);
    expect(response.json).toHaveBeenCalledWith({
      message: "Candidatura removida do histórico",
    });
  });
});
