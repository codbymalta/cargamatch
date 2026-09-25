import bcrypt from "bcryptjs";
import prisma from "../src/database/prismaClient";

async function main(): Promise<void> {
  await prisma.interest.deleteMany();
  await prisma.freight.deleteMany();
  await prisma.driver.deleteMany();
  await prisma.dispatcher.deleteMany();

  const password = await bcrypt.hash("123456", 10);

  const driver = await prisma.driver.create({
    data: {
      name: "Anderson",
      cnh: "12345678900",
      email: "motorista@teste.com",
      password,
      city: "Rio Grande",
      truckType: "Truck",
      plate: "ABC1D23",
      renavam: "12345678901",
      capacity: 25000,
    },
  });

  const dispatcher = await prisma.dispatcher.create({
    data: {
      companyName: "Empresa Teste",
      cnpj: "00.000.000/0001-00",
      email: "despachante@teste.com",
      password,
      phone: "(53) 99999-9999",
    },
  });

  const freight = await prisma.freight.create({
    data: {
      origin: "Rio Grande",
      destination: "Porto Alegre",
      cargoType: "Carga geral",
      containerType: "40 pés",
      containerQuantity: 1,
      weight: 20000,
      value: 2500,
      deadline: new Date("2026-12-20"),
      status: "ABERTO",
      dispatcherId: dispatcher.id,
    },
  });

  await prisma.interest.create({ data: { freightId: freight.id, driverId: driver.id } });
  console.log("Seed executado com sucesso");
}

main()
  .catch((error: unknown) => {
    console.error("Erro ao executar seed", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
