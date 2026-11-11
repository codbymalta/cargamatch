import { afterAll, afterEach, describe, expect, it } from "vitest";
import prisma from "../../src/database/prismaClient.js";
import {
  completeFreight,
  confirmFreight,
  selectDriver,
} from "../../src/services/freightService.js";

async function clearDatabase() {
  await prisma.interest.deleteMany();
  await prisma.freight.deleteMany();
  await prisma.driver.deleteMany();
  await prisma.dispatcher.deleteMany();
}

async function createFreightScenario() {
  const dispatcher = await prisma.dispatcher.create({
    data: {
      companyName: "Empresa de Teste",
      cnpj: "12345678000190",
      email: "empresa@teste.com",
      password: "hash",
      phone: "53999999999",
    },
  });
  const driver = await prisma.driver.create({
    data: {
      name: "Motorista de Teste",
      cnh: "12345678901",
      email: "motorista@teste.com",
      password: "hash",
      city: "Rio Grande",
      truckType: "Truck",
      plate: "ABC1D23",
      renavam: "12345678901",
      capacity: 25_000,
    },
  });
  const freight = await prisma.freight.create({
    data: {
      origin: "Rio Grande",
      destination: "Porto Alegre",
      cargoType: "Carga geral",
      containerType: "40 pés",
      containerQuantity: 1,
      weight: 20_000,
      value: "2500.50",
      deadline: new Date("2099-12-20T00:00:00.000Z"),
      dispatcherId: dispatcher.id,
    },
  });

  await prisma.interest.create({
    data: { freightId: freight.id, driverId: driver.id },
  });

  return { dispatcher, driver, freight };
}

describe("freight flow with MySQL", () => {
  afterEach(clearDatabase);
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("enforces unique driver identifiers in the migrated schema", async () => {
    const scenario = await createFreightScenario();

    await expect(
      prisma.driver.create({
        data: {
          name: "Outro Motorista",
          cnh: scenario.driver.cnh,
          email: "outro@teste.com",
          password: "hash",
          city: "Pelotas",
          truckType: "Carreta",
          plate: "DEF1G23",
          renavam: "10987654321",
          capacity: 30_000,
        },
      }),
    ).rejects.toMatchObject({ code: "P2002" });
  });

  it("persists money and the complete assignment flow", async () => {
    const { dispatcher, driver, freight } = await createFreightScenario();

    const selected = await selectDriver(
      freight.id,
      { driverId: driver.id },
      dispatcher.id,
    );
    expect(selected.status).toBe("SELECIONADO");

    const confirmed = await confirmFreight(freight.id, driver.id);
    expect(confirmed.status).toBe("EM_ANDAMENTO");

    const completed = await completeFreight(freight.id, driver.id);
    expect(completed.status).toBe("FINALIZADO");

    const [storedFreight, storedDriver, storedInterest] = await Promise.all([
      prisma.freight.findUniqueOrThrow({ where: { id: freight.id } }),
      prisma.driver.findUniqueOrThrow({ where: { id: driver.id } }),
      prisma.interest.findUniqueOrThrow({
        where: { freightId_driverId: { freightId: freight.id, driverId: driver.id } },
      }),
    ]);

    expect(Number(storedFreight.value)).toBe(2500.5);
    expect(storedFreight.status).toBe("FINALIZADO");
    expect(storedDriver.pendingSelection).toBe(false);
    expect(storedInterest.status).toBe("ACEITO");
  });
});
