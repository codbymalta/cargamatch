import prisma from "../database/prismaClient.js";
import { AppError } from "../errors/AppError.js";
import type {
  CreateFreightInput,
  SelectDriverInput,
  UpdateFreightInput,
} from "../types/domain.js";

function serializeFreightValue<T extends { value: unknown }>(freight: T) {
  return {
    ...freight,
    value: Number(freight.value),
  };
}

export async function createFreight(
  data: CreateFreightInput,
  dispatcherId: number,
) {
  const freight = await prisma.freight.create({
    data: {
      ...data,
      containerQuantity: Number(data.containerQuantity),
      weight: Number(data.weight),
      value: Number(data.value),
      deadline: new Date(`${data.deadline}T00:00:00.000Z`),
      status: "ABERTO",
      dispatcherId,
    },
  });

  return serializeFreightValue(freight);
}

export async function updateFreight(
  freightId: number,
  data: UpdateFreightInput,
  dispatcherId: number,
) {
  const updated = await prisma.freight.updateMany({
    where: {
      id: freightId,
      dispatcherId,
      status: "ABERTO",
      interests: { none: {} },
    },
    data: {
      ...data,
      containerQuantity: Number(data.containerQuantity),
      weight: Number(data.weight),
      value: Number(data.value),
      deadline: new Date(`${data.deadline}T00:00:00.000Z`),
    },
  });

  if (updated.count !== 1) {
    throw new AppError(
      "Este frete não pode mais ser editado porque recebeu candidaturas ou mudou de status.",
      409,
    );
  }

  const freight = await prisma.freight.findUnique({ where: { id: freightId } });

  if (!freight) {
    throw new AppError("Frete não encontrado", 404);
  }

  return serializeFreightValue(freight);
}

export async function listOpenFreights() {
  const freights = await prisma.freight.findMany({
    where: {
      status: "ABERTO",
    },
    include: {
      dispatcher: {
        select: {
          id: true,
          companyName: true,
        },
      },
    },
  });

  return freights.map(serializeFreightValue);
}

export async function listFreightsByDispatcher(dispatcherId: number) {
  const freights = await prisma.freight.findMany({
    where: {
      dispatcherId,
    },
    include: {
      driver: {
        select: {
          id: true,
          name: true,
          city: true,
          truckType: true,
          plate: true,
          capacity: true,
        },
      },
    },
  });

  return freights.map(serializeFreightValue);
}
export async function selectDriver(
  freightId: number,
  data: SelectDriverInput,
  dispatcherId: number,
) {
  return prisma.$transaction(async (tx) => {
    const freight = await tx.freight.findUnique({
      where: {
        id: freightId,
      },
    });

    if (!freight) {
      throw new AppError("Frete não encontrado", 404);
    }

    if (freight.dispatcherId !== dispatcherId) {
      throw new AppError(
        "Você não tem permissão para selecionar motorista neste frete",
        403,
      );
    }

    if (freight.status !== "ABERTO") {
      throw new AppError(
        "Apenas fretes abertos podem receber seleção de motorista",
        409,
      );
    }
    const interest = await tx.interest.findUnique({
      where: {
        freightId_driverId: {
          freightId,
          driverId: data.driverId,
        },
      },
    });

    if (!interest) {
      throw new AppError("Este motorista não demonstrou interesse no frete", 404);
    }

    if (interest.status !== "PENDENTE") {
      throw new AppError("Este interesse não está disponível para seleção", 409);
    }
    const driver = await tx.driver.findUnique({
      where: {
        id: data.driverId,
      },
    });

    if (!driver) {
      throw new AppError("Motorista não encontrado", 404);
    }

    if (driver.capacity < freight.weight) {
      throw new AppError(
        "A capacidade do caminhão é insuficiente para o peso deste frete",
        422,
      );
    }

    const driverLock = await tx.driver.updateMany({
      where: {
        id: data.driverId,
        pendingSelection: false,
      },
      data: {
        pendingSelection: true,
      },
    });

    if (driverLock.count !== 1) {
      throw new AppError(
        "Este motorista já possui um frete em andamento",
        409,
      );
    }

    const freightLock = await tx.freight.updateMany({
      where: {
        id: freightId,
        dispatcherId,
        status: "ABERTO",
      },
      data: {
        driverId: data.driverId,
        status: "SELECIONADO",
      },
    });

    if (freightLock.count !== 1) {
      throw new AppError(
        "Este frete não está mais disponível para seleção",
        409,
      );
    }

    const interestLock = await tx.interest.updateMany({
      where: {
        freightId,
        driverId: data.driverId,
        status: "PENDENTE",
      },
      data: {
        status: "ACEITO",
      },
    });

    if (interestLock.count !== 1) {
      throw new AppError(
        "Este interesse não está disponível para seleção",
        409,
      );
    }

    const updatedFreight = await tx.freight.findUnique({
      where: { id: freightId },
    });

    if (!updatedFreight) {
      throw new AppError("Frete não encontrado", 404);
    }

    return serializeFreightValue(updatedFreight);
  });
}

export async function confirmFreight(
  freightId: number,
  driverId: number,
) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.freight.updateMany({
      where: { id: freightId, driverId, status: "SELECIONADO" },
      data: { status: "EM_ANDAMENTO" },
    });

    if (updated.count !== 1) {
      const freight = await tx.freight.findUnique({ where: { id: freightId } });
      if (!freight) throw new AppError("Frete não encontrado", 404);
      if (freight.driverId !== driverId) {
        throw new AppError("Você não foi selecionado para este frete", 403);
      }
      throw new AppError("Apenas fretes selecionados podem ser confirmados", 409);
    }

    await tx.interest.updateMany({
      where: { driverId, freightId: { not: freightId }, status: "PENDENTE" },
      data: { status: "CANCELADO" },
    });

    const freight = await tx.freight.findUnique({ where: { id: freightId } });
    if (!freight) throw new AppError("Frete não encontrado", 404);
    return serializeFreightValue(freight);
  });
}

export async function rejectFreight(
  freightId: number,
  driverId: number,
) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.freight.updateMany({
      where: { id: freightId, driverId, status: "SELECIONADO" },
      data: { driverId: null, status: "ABERTO" },
    });

    if (updated.count !== 1) {
      const freight = await tx.freight.findUnique({ where: { id: freightId } });
      if (!freight) throw new AppError("Frete não encontrado", 404);
      if (freight.driverId !== driverId) {
        throw new AppError("Você não foi selecionado para este frete", 403);
      }
      throw new AppError("Apenas fretes selecionados podem ser recusados", 409);
    }

    await tx.interest.updateMany({
      where: { freightId, driverId, status: "ACEITO" },
      data: { status: "RECUSADO" },
    });
    await tx.driver.update({
      where: { id: driverId },
      data: { pendingSelection: false },
    });

    const freight = await tx.freight.findUnique({ where: { id: freightId } });
    if (!freight) throw new AppError("Frete não encontrado", 404);
    return serializeFreightValue(freight);
  });
}

export async function completeFreight(
  freightId: number,
  driverId: number,
) {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.freight.updateMany({
      where: { id: freightId, driverId, status: "EM_ANDAMENTO" },
      data: { status: "FINALIZADO" },
    });

    if (updated.count !== 1) {
      const freight = await tx.freight.findUnique({ where: { id: freightId } });
      if (!freight) throw new AppError("Frete não encontrado", 404);
      if (freight.driverId !== driverId) {
        throw new AppError("Você não foi selecionado para este frete", 403);
      }
      throw new AppError("Apenas fretes em andamento podem ser finalizados", 409);
    }

    await tx.driver.update({
      where: { id: driverId },
      data: { pendingSelection: false },
    });

    const freight = await tx.freight.findUnique({ where: { id: freightId } });
    if (!freight) throw new AppError("Frete não encontrado", 404);
    return serializeFreightValue(freight);
  });
}

export async function listFreightByDriver(driverId: number) {
  const freights = await prisma.freight.findMany({
    where: {
      driverId,
      status: {
        in: ["SELECIONADO", "EM_ANDAMENTO"],
      },
    },
    include: {
      dispatcher: {
        select: {
          id: true,
          companyName: true,
          email: true,
          phone: true,
        },
      },
    },
  });

  return freights.map(serializeFreightValue);
}
