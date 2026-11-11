import prisma from "../database/prismaClient.js";
import { AppError } from "../errors/AppError.js";
import type { CreateInterestInput } from "../types/domain.js";

const driverPublicSelect = {
  id: true,
  name: true,
  city: true,
  truckType: true,
  capacity: true,
} as const;

function serializeFreightValue<T extends { value: unknown }>(freight: T) {
  return {
    ...freight,
    value: Number(freight.value),
  };
}

export async function createInterest(data: CreateInterestInput, driverId: number) {
  const freightId = Number(data.freightId);
  return prisma.$transaction(async (tx) => {
    const [freight, driver] = await Promise.all([
      tx.freight.findUnique({ where: { id: freightId } }),
      tx.driver.findUnique({ where: { id: driverId } }),
    ]);

    if (!freight) throw new AppError("Frete não encontrado", 404);
    if (freight.status !== "ABERTO") {
      throw new AppError(
        "Só é possível demonstrar interesse em fretes abertos",
        409,
      );
    }
    if (!driver) throw new AppError("Motorista não encontrado", 404);

    const driverLock = await tx.driver.updateMany({
      where: { id: driverId, pendingSelection: false },
      data: { updatedAt: new Date() },
    });

    if (driverLock.count !== 1) {
      throw new AppError(
        "Você possui um frete em andamento e não pode se candidatar agora",
        409,
      );
    }

    const existingInterest = await tx.interest.findUnique({
      where: { freightId_driverId: { freightId, driverId } },
    });
    if (existingInterest) {
      throw new AppError("Motorista já demonstrou interesse neste frete", 409);
    }

    return tx.interest.create({ data: { freightId, driverId } });
  });
}


export async function listInterestsByFreight(freightId: number, dispatcherId: number,) {
  const id = Number(freightId);
  const freight = await prisma.freight.findUnique({ where: { id } });
  if (!freight) throw new AppError("Frete não encontrado", 404);
  if (freight.dispatcherId !== dispatcherId) {
    throw new AppError(
      "Você não tem permissão para visualizar candidatos deste frete",
      403,
    )
  }

  const interests = await prisma.interest.findMany({ where: { freightId: id }, include: { driver: { select: driverPublicSelect, } } });
  return { freight: serializeFreightValue(freight), interests };
}

export async function listInterestsByDriver(driverId: number) {
  const interests = await prisma.interest.findMany({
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

  return interests.map((interest) => ({
    ...interest,
    freight: serializeFreightValue(interest.freight),
  }));
}

export async function removeCancelledInterest(interestId: number, driverId: number) {
  const result = await prisma.interest.deleteMany({
    where: {
      id: interestId,
      driverId,
      status: "CANCELADO",
    },
  });

  if (result.count !== 1) {
    throw new AppError("Candidatura cancelada não encontrada", 404);
  }
}
