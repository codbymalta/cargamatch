import prisma from "../database/prismaClient.js";
import type { CreateInterestInput } from "../types/domain.js";

const driverPublicSelect = {
  id: true,
  name: true,
  city: true,
  truckType: true,
  capacity: true,
} as const;

export async function createInterest(data: CreateInterestInput, driverId: number) {
  const freightId = Number(data.freightId);
  const [freight, driver] = await Promise.all([
    prisma.freight.findUnique({ where: { id: freightId } }),
    prisma.driver.findUnique({ where: { id: driverId } }),
  ]);

  if (!freight) throw new Error("Frete não encontrado");
  if (freight.status !== "ABERTO") {
    throw new Error(
      "Só é possível demonstrar interesse em fretes abertos",
    );
  }
  if (!driver) throw new Error("Motorista não encontrado");


  const existingInterest = await prisma.interest.findUnique({
    where: { freightId_driverId: { freightId, driverId } },
  });
  if (existingInterest) throw new Error("Motorista já demonstrou interesse neste frete");

  return prisma.interest.create({ data: { freightId, driverId } });
}


export async function listInterestsByFreight(freightId: number, dispatcherId: number,) {
  const id = Number(freightId);
  const freight = await prisma.freight.findUnique({ where: { id } });
  if (!freight) throw new Error("Frete não encontrado");
  if (freight.dispatcherId !== dispatcherId) {
    throw new Error(
      "Você não tem permissão para visualizar candidatos deste frete",
    )
  }

  const interests = await prisma.interest.findMany({ where: { freightId: id }, include: { driver: { select: driverPublicSelect, } } });
  return { freight, interests };
}

export function listInterestsByDriver(driverId: number) {
  return prisma.interest.findMany({
    where: {
      driverId,
    },
    include: {
      freight: {
        include: {
          dispatcher: {
            select: {
              id: true,
              companyName: true,
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
