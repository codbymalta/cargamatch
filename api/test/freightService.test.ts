import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  freight: {
    create: vi.fn(),
    findFirst: vi.fn(),
    findMany: vi.fn(),
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  interest: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  driver: {
    findUnique: vi.fn(),
  },
  $transaction: vi.fn(),
}));

vi.mock("../src/database/prismaClient.js", () => ({
  default: prismaMock,
}));

import {
  confirmFreight,
  rejectFreight,
  selectDriver,
} from "../src/services/freightService.js";

const openFreight = {
  id: 10,
  dispatcherId: 20,
  driverId: null,
  status: "ABERTO",
  weight: 20_000,
};

describe("freightService", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("selects an interested driver with enough capacity", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 25_000 });
    prismaMock.freight.findFirst.mockResolvedValue(null);
    prismaMock.freight.update.mockReturnValue("updated-freight");
    prismaMock.interest.update.mockReturnValue("updated-interest");
    prismaMock.$transaction.mockResolvedValue([
      { ...openFreight, driverId: 30, status: "SELECIONADO" },
      { status: "ACEITO" },
    ]);

    const result = await selectDriver(10, { driverId: 30 }, 20);

    expect(result).toMatchObject({ driverId: 30, status: "SELECIONADO" });
    expect(prismaMock.freight.update).toHaveBeenCalledWith({
      where: { id: 10 },
      data: { driverId: 30, status: "SELECIONADO" },
    });
    expect(prismaMock.interest.update).toHaveBeenCalledWith({
      where: { freightId_driverId: { freightId: 10, driverId: 30 } },
      data: { status: "ACEITO" },
    });
  });

  it("does not select a driver whose truck capacity is insufficient", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 10_000 });

    await expect(selectDriver(10, { driverId: 30 }, 20)).rejects.toThrow(
      "A capacidade do caminhão é insuficiente para o peso deste frete",
    );
    expect(prismaMock.freight.update).not.toHaveBeenCalled();
  });

  it("reserves a driver only while a freight awaits confirmation", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(openFreight);
    prismaMock.interest.findUnique.mockResolvedValue({ status: "PENDENTE" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 30, capacity: 25_000 });
    prismaMock.freight.findFirst.mockResolvedValue(null);
    prismaMock.freight.update.mockReturnValue("updated-freight");
    prismaMock.interest.update.mockReturnValue("updated-interest");
    prismaMock.$transaction.mockResolvedValue([
      { ...openFreight, driverId: 30, status: "SELECIONADO" },
      { status: "ACEITO" },
    ]);

    await expect(selectDriver(10, { driverId: 30 }, 20)).resolves.toMatchObject({
      driverId: 30,
      status: "SELECIONADO",
    });
    expect(prismaMock.freight.findFirst).toHaveBeenCalledWith({
      where: {
        driverId: 30,
        status: "SELECIONADO",
      },
    });
  });

  it("confirms a freight only for the selected driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "SELECIONADO",
    });
    prismaMock.freight.update.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "FECHADO",
    });

    const result = await confirmFreight(10, 30);

    expect(result).toMatchObject({ status: "FECHADO" });
    expect(prismaMock.freight.update).toHaveBeenCalledWith({
      where: { id: 10 },
      data: { status: "FECHADO" },
    });
  });

  it("reopens a rejected freight and marks the interest as rejected", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({
      ...openFreight,
      driverId: 30,
      status: "SELECIONADO",
    });
    prismaMock.freight.update.mockReturnValue("reopened-freight");
    prismaMock.interest.update.mockReturnValue("rejected-interest");
    prismaMock.$transaction.mockResolvedValue([
      { ...openFreight, driverId: null, status: "ABERTO" },
      { status: "RECUSADO" },
    ]);

    const result = await rejectFreight(10, 30);

    expect(result).toMatchObject({ driverId: null, status: "ABERTO" });
    expect(prismaMock.freight.update).toHaveBeenCalledWith({
      where: { id: 10 },
      data: { driverId: null, status: "ABERTO" },
    });
    expect(prismaMock.interest.update).toHaveBeenCalledWith({
      where: { freightId_driverId: { freightId: 10, driverId: 30 } },
      data: { status: "RECUSADO" },
    });
  });
});
