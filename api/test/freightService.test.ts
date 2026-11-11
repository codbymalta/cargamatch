import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  freight: {
    findUnique: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
  },
  interest: {
    findUnique: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
  },
  driver: {
    findUnique: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
  },
  $transaction: vi.fn(),
}));

vi.mock("../src/database/prismaClient.js", () => ({
  default: prismaMock,
}));

import {
  completeFreight,
  confirmFreight,
  rejectFreight,
  selectDriver,
  updateFreight,
} from "../src/services/freightService.js";

const openFreight = {
  id: 10,
  dispatcherId: 20,
  driverId: null,
  status: "ABERTO",
  weight: 20_000,
  value: 2_500,
};

function mockTransaction() {
  prismaMock.$transaction.mockImplementation(async (operations: unknown) => {
    if (typeof operations === "function") {
      return operations(prismaMock);
    }

    return Promise.all(operations as Promise<unknown>[]);
  });
}

describe("freightService", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockTransaction();
  });

  it("selects an interested available driver with enough capacity", async () => {
    prismaMock.freight.findUnique
      .mockResolvedValueOnce(openFreight)
      .mockResolvedValueOnce({ ...openFreight, driverId: 30, status: "SELECIONADO" });
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 25_000 });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.freight.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.interest.updateMany.mockResolvedValue({ count: 1 });

    const result = await selectDriver(10, { driverId: 30 }, 20);

    expect(result).toMatchObject({ driverId: 30, status: "SELECIONADO" });
    expect(prismaMock.driver.updateMany).toHaveBeenCalledWith({
      where: { id: 30, pendingSelection: false },
      data: { pendingSelection: true },
    });
    expect(prismaMock.freight.updateMany).toHaveBeenCalledWith({
      where: { id: 10, dispatcherId: 20, status: "ABERTO" },
      data: { driverId: 30, status: "SELECIONADO" },
    });
    expect(prismaMock.interest.updateMany).toHaveBeenCalledWith({
      where: { freightId: 10, driverId: 30, status: "PENDENTE" },
      data: { status: "ACEITO" },
    });
  });

  it("rejects a selection when another request already reserved the driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 25_000 });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 0 });

    await expect(selectDriver(10, { driverId: 30 }, 20)).rejects.toThrow(
      "Este motorista já possui um frete em andamento",
    );
    expect(prismaMock.freight.updateMany).not.toHaveBeenCalled();
  });

  it("rejects a selection when another request already selected the freight", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 25_000 });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.freight.updateMany.mockResolvedValue({ count: 0 });

    await expect(selectDriver(10, { driverId: 30 }, 20)).rejects.toThrow(
      "Este frete não está mais disponível para seleção",
    );
  });

  it("does not select a driver whose truck capacity is insufficient", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 10_000 });

    await expect(selectDriver(10, { driverId: 30 }, 20)).rejects.toThrow(
      "A capacidade do caminhão é insuficiente para o peso deste frete",
    );
    expect(prismaMock.driver.updateMany).not.toHaveBeenCalled();
  });

  it("confirms a freight, starts the delivery and cancels other pending applications", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "EM_ANDAMENTO",
    });
    prismaMock.freight.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.interest.updateMany.mockResolvedValue({ count: 2 });

    const result = await confirmFreight(10, 30);

    expect(result).toMatchObject({ status: "EM_ANDAMENTO" });
    expect(prismaMock.freight.updateMany).toHaveBeenCalledWith({
      where: { id: 10, driverId: 30, status: "SELECIONADO" },
      data: { status: "EM_ANDAMENTO" },
    });
    expect(prismaMock.interest.updateMany).toHaveBeenCalledWith({
      where: { driverId: 30, freightId: { not: 10 }, status: "PENDENTE" },
      data: { status: "CANCELADO" },
    });
  });

  it("reopens a rejected freight and releases the driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: null,
      status: "ABERTO",
    });
    prismaMock.freight.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.interest.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.driver.update.mockResolvedValue({ pendingSelection: false });

    const result = await rejectFreight(10, 30);

    expect(result).toMatchObject({ driverId: null, status: "ABERTO" });
    expect(prismaMock.freight.updateMany).toHaveBeenCalledWith({
      where: { id: 10, driverId: 30, status: "SELECIONADO" },
      data: { driverId: null, status: "ABERTO" },
    });
    expect(prismaMock.driver.update).toHaveBeenCalledWith({
      where: { id: 30 },
      data: { pendingSelection: false },
    });
  });

  it("finalizes an in-progress freight and releases the driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "FINALIZADO",
    });
    prismaMock.freight.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.driver.update.mockResolvedValue({ pendingSelection: false });

    const result = await completeFreight(10, 30);

    expect(result).toMatchObject({ status: "FINALIZADO" });
    expect(prismaMock.freight.updateMany).toHaveBeenCalledWith({
      where: { id: 10, driverId: 30, status: "EM_ANDAMENTO" },
      data: { status: "FINALIZADO" },
    });
    expect(prismaMock.driver.update).toHaveBeenCalledWith({
      where: { id: 30 },
      data: { pendingSelection: false },
    });
  });

  it("rejects a repeated confirmation without changing related applications", async () => {
    prismaMock.freight.updateMany.mockResolvedValue({ count: 0 });
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "EM_ANDAMENTO",
    });

    await expect(confirmFreight(10, 30)).rejects.toThrow(
      "Apenas fretes selecionados podem ser confirmados",
    );
    expect(prismaMock.interest.updateMany).not.toHaveBeenCalled();
  });

  it("rejects a repeated refusal without releasing the driver twice", async () => {
    prismaMock.freight.updateMany.mockResolvedValue({ count: 0 });
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "ABERTO",
    });

    await expect(rejectFreight(10, 30)).rejects.toThrow(
      "Apenas fretes selecionados podem ser recusados",
    );
    expect(prismaMock.driver.update).not.toHaveBeenCalled();
  });

  it("rejects a repeated completion without releasing the driver twice", async () => {
    prismaMock.freight.updateMany.mockResolvedValue({ count: 0 });
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "FINALIZADO",
    });

    await expect(completeFreight(10, 30)).rejects.toThrow(
      "Apenas fretes em andamento podem ser finalizados",
    );
    expect(prismaMock.driver.update).not.toHaveBeenCalled();
  });

  it("updates an open freight that has no applications", async () => {
    prismaMock.freight.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.freight.findUnique.mockResolvedValue({ ...openFreight, origin: "Pelotas" });

    const result = await updateFreight(10, {
      origin: "Pelotas", destination: "Porto Alegre", cargoType: "Carga geral",
      containerType: "40 pés", containerQuantity: 1, weight: 20_000,
      value: 2_500, deadline: "2099-12-20",
    }, 20);

    expect(result).toMatchObject({ origin: "Pelotas" });
    expect(prismaMock.freight.updateMany).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ id: 10, dispatcherId: 20, status: "ABERTO", interests: { none: {} } }),
    }));
  });

  it("blocks editing when the freight has applications or changed status", async () => {
    prismaMock.freight.updateMany.mockResolvedValue({ count: 0 });

    await expect(updateFreight(10, {
      origin: "Pelotas", destination: "Porto Alegre", cargoType: "Carga geral",
      containerType: "40 pés", containerQuantity: 1, weight: 20_000,
      value: 2_500, deadline: "2099-12-20",
    }, 20)).rejects.toThrow("não pode mais ser editado");
  });
});
