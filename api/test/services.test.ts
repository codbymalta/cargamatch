import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  dispatcher: { create: vi.fn(), findUnique: vi.fn() },
  driver: { create: vi.fn(), findUnique: vi.fn(), updateMany: vi.fn() },
  freight: { create: vi.fn(), findMany: vi.fn(), findUnique: vi.fn() },
  interest: { create: vi.fn(), deleteMany: vi.fn(), findMany: vi.fn(), findUnique: vi.fn() },
  $transaction: vi.fn(),
}));

const bcryptMock = vi.hoisted(() => ({
  compare: vi.fn(),
  hash: vi.fn(),
}));

const generateTokenMock = vi.hoisted(() => vi.fn());

vi.mock("../src/database/prismaClient.js", () => ({ default: prismaMock }));
vi.mock("bcryptjs", () => ({ default: bcryptMock }));
vi.mock("../src/utils/generateToken.js", () => ({ default: generateTokenMock }));

import { login } from "../src/services/authService.js";
import { createDispatcher } from "../src/services/dispatcherService.js";
import { createDriver } from "../src/services/driverService.js";
import {
  createFreight,
  listFreightByDriver,
  listFreightsByDispatcher,
  listOpenFreights,
} from "../src/services/freightService.js";
import {
  createInterest,
  listInterestsByDriver,
  listInterestsByFreight,
  removeCancelledInterest,
} from "../src/services/interestService.js";

describe("registration and authentication services", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    prismaMock.$transaction.mockImplementation(async (callback) => callback(prismaMock));
  });

  it("hashes the driver password before saving the profile", async () => {
    bcryptMock.hash.mockResolvedValue("hashed-password");
    prismaMock.driver.create.mockResolvedValue({ id: 1, name: "Ana" });

    await createDriver({
      name: "Ana",
      cnh: "12345678901",
      email: "ana@teste.com",
      password: "senha-segura",
      city: "Rio Grande",
      truckType: "Truck",
      plate: "ABC1D23",
      renavam: "12345678901",
      capacity: 20,
    });

    expect(bcryptMock.hash).toHaveBeenCalledWith("senha-segura", 10);
    expect(prismaMock.driver.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ password: "hashed-password", capacity: 20 }),
      }),
    );
  });

  it("hashes the dispatcher password before saving the profile", async () => {
    bcryptMock.hash.mockResolvedValue("hashed-password");
    prismaMock.dispatcher.create.mockResolvedValue({ id: 2, companyName: "Carga" });

    await createDispatcher({
      companyName: "Carga",
      cnpj: "12345678000190",
      email: "empresa@teste.com",
      password: "senha-segura",
      phone: "53999999999",
    });

    expect(bcryptMock.hash).toHaveBeenCalledWith("senha-segura", 10);
    expect(prismaMock.dispatcher.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ password: "hashed-password" }) }),
    );
  });

  it("returns a safe user and token after valid driver authentication", async () => {
    prismaMock.driver.findUnique.mockResolvedValue({
      id: 1,
      email: "ana@teste.com",
      password: "hashed-password",
      name: "Ana",
    });
    bcryptMock.compare.mockResolvedValue(true);
    generateTokenMock.mockReturnValue("signed-token");

    const result = await login({
      email: "ana@teste.com",
      password: "senha-segura",
      role: "motorista",
    });

    expect(result).toEqual({
      user: { id: 1, email: "ana@teste.com", name: "Ana" },
      role: "motorista",
      token: "signed-token",
    });
    expect(result.user).not.toHaveProperty("password");
  });

  it("rejects authentication when the password does not match", async () => {
    prismaMock.dispatcher.findUnique.mockResolvedValue({ password: "hashed-password" });
    bcryptMock.compare.mockResolvedValue(false);

    await expect(
      login({ email: "empresa@teste.com", password: "errada", role: "despachante" }),
    ).rejects.toThrow("Email, senha ou perfil inválidos");
  });
});

describe("interest service", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    prismaMock.$transaction.mockImplementation(async (callback) => callback(prismaMock));
  });

  it("creates interest only for an open freight and an existing driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({ id: 10, status: "ABERTO" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 20, pendingSelection: false });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.interest.findUnique.mockResolvedValue(null);
    prismaMock.interest.create.mockResolvedValue({ id: 30, freightId: 10, driverId: 20 });

    const result = await createInterest({ freightId: 10 }, 20);

    expect(result).toMatchObject({ freightId: 10, driverId: 20 });
    expect(prismaMock.interest.create).toHaveBeenCalledWith({
      data: { freightId: 10, driverId: 20 },
    });
  });

  it("rejects duplicate interest from the same driver", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({ id: 10, status: "ABERTO" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 20, pendingSelection: false });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 1 });
    prismaMock.interest.findUnique.mockResolvedValue({ id: 30 });

    await expect(createInterest({ freightId: 10 }, 20)).rejects.toThrow(
      "Motorista já demonstrou interesse neste frete",
    );
    expect(prismaMock.interest.create).not.toHaveBeenCalled();
  });

  it("rejects interest for a freight that is no longer open", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({ id: 10, status: "EM_ANDAMENTO" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 20, pendingSelection: false });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 1 });

    await expect(createInterest({ freightId: 10 }, 20)).rejects.toThrow(
      "Só é possível demonstrar interesse em fretes abertos",
    );
  });

  it("rejects interest while the driver is reserved by another freight", async () => {
    prismaMock.freight.findUnique.mockResolvedValue({ id: 10, status: "ABERTO" });
    prismaMock.driver.findUnique.mockResolvedValue({ id: 20, pendingSelection: true });
    prismaMock.driver.updateMany.mockResolvedValue({ count: 0 });

    await expect(createInterest({ freightId: 10 }, 20)).rejects.toThrow(
      "Você possui um frete em andamento e não pode se candidatar agora",
    );
    expect(prismaMock.interest.create).not.toHaveBeenCalled();
  });

  it("returns freight candidates only to its dispatcher", async () => {
    const freight = { id: 10, dispatcherId: 40, value: 2_500.5 };
    prismaMock.freight.findUnique.mockResolvedValue(freight);
    prismaMock.interest.findMany.mockResolvedValue([{ id: 30 }]);

    await expect(listInterestsByFreight(10, 99)).rejects.toThrow(
      "Você não tem permissão para visualizar candidatos deste frete",
    );

    const result = await listInterestsByFreight(10, 40);

    expect(result).toEqual({ freight, interests: [{ id: 30 }] });
  });

  it("rejects candidate queries for an unknown freight", async () => {
    prismaMock.freight.findUnique.mockResolvedValue(null);

    await expect(listInterestsByFreight(10, 40)).rejects.toThrow("Frete não encontrado");
  });

  it("lists a driver's applications from newest to oldest", async () => {
    prismaMock.interest.findMany.mockResolvedValue([
      { id: 30, freight: { id: 10, value: "2500.00" } },
    ]);

    await expect(listInterestsByDriver(20)).resolves.toEqual([
      { id: 30, freight: { id: 10, value: 2500 } },
    ]);
    expect(prismaMock.interest.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { driverId: 20 }, orderBy: { createdAt: "desc" } }),
    );
  });

  it("removes only the driver's cancelled application", async () => {
    prismaMock.interest.deleteMany.mockResolvedValue({ count: 1 });

    await expect(removeCancelledInterest(30, 20)).resolves.toBeUndefined();
    expect(prismaMock.interest.deleteMany).toHaveBeenCalledWith({
      where: { id: 30, driverId: 20, status: "CANCELADO" },
    });
  });

  it("does not remove an application that is not cancelled or does not belong to the driver", async () => {
    prismaMock.interest.deleteMany.mockResolvedValue({ count: 0 });

    await expect(removeCancelledInterest(30, 20)).rejects.toThrow(
      "Candidatura cancelada não encontrada",
    );
  });
});

describe("freight query service", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("normalizes freight numeric fields and sets it as open on creation", async () => {
    prismaMock.freight.create.mockResolvedValue({ id: 10, status: "ABERTO" });

    await createFreight(
      {
        origin: "Rio Grande",
        destination: "Porto Alegre",
        cargoType: "Carga geral",
        containerType: "40 pés",
        containerQuantity: 1,
        weight: 20_000,
        value: 2_500,
        deadline: "2026-12-20",
      },
      20,
    );

    expect(prismaMock.freight.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: "ABERTO",
          dispatcherId: 20,
          deadline: expect.any(Date),
        }),
      }),
    );
  });

  it("queries only open freights with public dispatcher information", async () => {
    prismaMock.freight.findMany.mockResolvedValue([{ id: 10, value: "2500.00" }]);

    await expect(listOpenFreights()).resolves.toEqual([{ id: 10, value: 2500 }]);
    expect(prismaMock.freight.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { status: "ABERTO" } }),
    );
  });

  it("queries freights by dispatcher and driver assignment", async () => {
    prismaMock.freight.findMany.mockResolvedValue([]);

    await listFreightsByDispatcher(20);
    await listFreightByDriver(30);

    expect(prismaMock.freight.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { dispatcherId: 20 } }),
    );
    expect(prismaMock.freight.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { driverId: 30, status: { in: ["SELECIONADO", "EM_ANDAMENTO"] } },
      }),
    );
  });
});
