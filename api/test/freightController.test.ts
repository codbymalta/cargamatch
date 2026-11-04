import type { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppError } from "../src/errors/AppError.js";

const freightServiceMock = vi.hoisted(() => ({
  completeFreight: vi.fn(),
  confirmFreight: vi.fn(),
  createFreight: vi.fn(),
  listFreightByDriver: vi.fn(),
  listFreightsByDispatcher: vi.fn(),
  listOpenFreights: vi.fn(),
  rejectFreight: vi.fn(),
  selectDriver: vi.fn(),
  updateFreight: vi.fn(),
}));

vi.mock("../src/services/freightService.js", () => freightServiceMock);

import {
  confirmFreight,
  completeFreight,
  createFreight,
  listAssignedFreights,
  listFreights,
  listMyFreights,
  rejectFreight,
  selectDriver,
  updateFreight,
} from "../src/controllers/freightController.js";

function createResponse() {
  const response = {
    json: vi.fn(),
    status: vi.fn(),
  };

  response.status.mockReturnValue(response);

  return response as unknown as Response;
}

const dispatcherRequest = {
  user: { id: 20, email: "empresa@teste.com", role: "despachante" },
} as unknown as Request;

const driverRequest = {
  user: { id: 30, email: "motorista@teste.com", role: "motorista" },
} as unknown as Request;

describe("freightController", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("creates a valid freight for the authenticated dispatcher", async () => {
    const request = {
      ...dispatcherRequest,
      body: {
        origin: "Rio Grande",
        destination: "Porto Alegre",
        cargoType: "Carga geral",
        containerType: "40 pés",
        containerQuantity: 1,
        weight: 20_000,
        value: 2_500,
        deadline: "2099-12-20",
      },
    } as Request;
    const response = createResponse();
    freightServiceMock.createFreight.mockResolvedValue({ id: 10 });

    await createFreight(request, response);

    expect(freightServiceMock.createFreight).toHaveBeenCalledWith(
      expect.objectContaining({ origin: "Rio Grande" }),
      20,
    );
    expect(response.status).toHaveBeenCalledWith(201);
  });

  it("rejects freight creation without an authenticated user", async () => {
    const response = createResponse();

    await createFreight({ body: {} } as Request, response);

    expect(response.status).toHaveBeenCalledWith(401);
    expect(freightServiceMock.createFreight).not.toHaveBeenCalled();
  });

  it("rejects invalid freight data before calling the service", async () => {
    const response = createResponse();

    await createFreight(
      { ...dispatcherRequest, body: { origin: "R" } } as Request,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(400);
    expect(freightServiceMock.createFreight).not.toHaveBeenCalled();
  });

  it("updates a valid open freight for its dispatcher", async () => {
    const response = createResponse();
    freightServiceMock.updateFreight.mockResolvedValue({ id: 10 });
    await updateFreight({ ...dispatcherRequest, params: { id: "10" }, body: {
      origin: "Rio Grande", destination: "Porto Alegre", cargoType: "Carga geral",
      containerType: "40 pés", containerQuantity: 1, weight: 20_000,
      value: 2500, deadline: "2099-12-20",
    } } as unknown as Request<{ id: string }>, response);

    expect(freightServiceMock.updateFreight).toHaveBeenCalledWith(10, expect.any(Object), 20);
    expect(response.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Frete atualizado com sucesso" }));
  });

  it("lists open freights", async () => {
    const response = createResponse();
    freightServiceMock.listOpenFreights.mockResolvedValue([{ id: 10 }]);

    await listFreights({} as Request, response);

    expect(response.json).toHaveBeenCalledWith([{ id: 10 }]);
  });

  it("selects a driver for a valid freight request", async () => {
    const request = {
      ...dispatcherRequest,
      params: { id: "10" },
      body: { driverId: 30 },
    } as unknown as Request<{ id: string }>;
    const response = createResponse();
    freightServiceMock.selectDriver.mockResolvedValue({ id: 10, status: "SELECIONADO" });

    await selectDriver(request, response);

    expect(freightServiceMock.selectDriver).toHaveBeenCalledWith(10, { driverId: 30 }, 20);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Motorista selecionado com sucesso" }),
    );
  });

  it("rejects selection when the freight id is invalid", async () => {
    const response = createResponse();

    await selectDriver(
      { ...dispatcherRequest, params: { id: "invalid" }, body: { driverId: 30 } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(400);
    expect(freightServiceMock.selectDriver).not.toHaveBeenCalled();
  });

  it("returns a business error when driver selection is not allowed", async () => {
    const response = createResponse();
    freightServiceMock.selectDriver.mockRejectedValue(
      new AppError("Motorista indisponível", 409),
    );

    await selectDriver(
      { ...dispatcherRequest, params: { id: "10" }, body: { driverId: 30 } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({ message: "Motorista indisponível" });
  });

  it("does not expose an unexpected selection error", async () => {
    const response = createResponse();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    freightServiceMock.selectDriver.mockRejectedValue(new Error("Database unavailable"));

    await selectDriver(
      { ...dispatcherRequest, params: { id: "10" }, body: { driverId: 30 } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro interno do servidor." });
    consoleError.mockRestore();
  });

  it("confirms a selected freight for its driver", async () => {
    const request = {
      ...driverRequest,
      params: { id: "10" },
    } as unknown as Request<{ id: string }>;
    const response = createResponse();
    freightServiceMock.confirmFreight.mockResolvedValue({ id: 10, status: "EM_ANDAMENTO" });

    await confirmFreight(request, response);

    expect(freightServiceMock.confirmFreight).toHaveBeenCalledWith(10, 30);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Frete confirmado com sucesso" }),
    );
  });

  it("rejects confirmation for an unauthenticated user", async () => {
    const response = createResponse();

    await confirmFreight({ params: { id: "10" } } as unknown as Request<{ id: string }>, response);

    expect(response.status).toHaveBeenCalledWith(401);
    expect(freightServiceMock.confirmFreight).not.toHaveBeenCalled();
  });

  it("finalizes an in-progress freight for its driver", async () => {
    const request = {
      ...driverRequest,
      params: { id: "10" },
    } as unknown as Request<{ id: string }>;
    const response = createResponse();
    freightServiceMock.completeFreight.mockResolvedValue({ id: 10, status: "FINALIZADO" });

    await completeFreight(request, response);

    expect(freightServiceMock.completeFreight).toHaveBeenCalledWith(10, 30);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: "Entrega finalizada com sucesso" }),
    );
  });

  it("reopens a rejected freight for its driver", async () => {
    const request = {
      ...driverRequest,
      params: { id: "10" },
    } as unknown as Request<{ id: string }>;
    const response = createResponse();
    freightServiceMock.rejectFreight.mockResolvedValue({ id: 10, status: "ABERTO" });

    await rejectFreight(request, response);

    expect(freightServiceMock.rejectFreight).toHaveBeenCalledWith(10, 30);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: expect.stringContaining("Frete recusado") }),
    );
  });

  it("returns a business error when a freight cannot be rejected", async () => {
    const response = createResponse();
    freightServiceMock.rejectFreight.mockRejectedValue(
      new AppError("Frete não selecionado", 409),
    );

    await rejectFreight(
      { ...driverRequest, params: { id: "10" } } as unknown as Request<{ id: string }>,
      response,
    );

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({ message: "Frete não selecionado" });
  });

  it("lists freights belonging to the authenticated dispatcher", async () => {
    const response = createResponse();
    freightServiceMock.listFreightsByDispatcher.mockResolvedValue([{ id: 10 }]);

    await listMyFreights(dispatcherRequest, response);

    expect(freightServiceMock.listFreightsByDispatcher).toHaveBeenCalledWith(20);
    expect(response.json).toHaveBeenCalledWith([{ id: 10 }]);
  });

  it("lists assigned freights for the authenticated driver", async () => {
    const response = createResponse();
    freightServiceMock.listFreightByDriver.mockResolvedValue([{ id: 10 }]);

    await listAssignedFreights(driverRequest, response);

    expect(freightServiceMock.listFreightByDriver).toHaveBeenCalledWith(30);
    expect(response.json).toHaveBeenCalledWith([{ id: 10 }]);
  });

  it("returns an internal error when a dispatcher freight list fails", async () => {
    const response = createResponse();
    freightServiceMock.listFreightsByDispatcher.mockRejectedValue(new Error("Database unavailable"));

    await listMyFreights(dispatcherRequest, response);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro ao listar seus fretes" });
  });

  it("returns an internal error when an assigned freight list fails", async () => {
    const response = createResponse();
    freightServiceMock.listFreightByDriver.mockRejectedValue(new Error("Database unavailable"));

    await listAssignedFreights(driverRequest, response);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro ao listar fretes do motorista" });
  });

  it("returns an internal error when listing open freights fails", async () => {
    const response = createResponse();
    freightServiceMock.listOpenFreights.mockRejectedValue(new Error("Database unavailable"));

    await listFreights({} as Request, response);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ message: "Erro ao listar fretes" });
  });
});
