import prisma from "../database/prismaClient.js";
import type {
  CreateFreightInput,
  SelectDriverInput,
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
  const freight = await prisma.freight.findUnique({
    where: {
      id: freightId,
    },
  });

  if (!freight) {
    throw new Error("Frete não encontrado");
  }

  if (freight.dispatcherId !== dispatcherId) {
    throw new Error("Você não tem permissão para selecionar motorista neste frete");
  }

  if (freight.status !== "ABERTO") {
    throw new Error("Apenas fretes abertos podem receber seleção de motorista");
  }
  const interest = await prisma.interest.findUnique({
    where: {
      freightId_driverId: {
        freightId,
        driverId: data.driverId,
      },
    },
  });

  if (!interest) {
    throw new Error("Este motorista não demonstrou interesse no frete");
  }

  if (interest.status !== "PENDENTE") {
    throw new Error("Este interesse não está disponível para seleção");
  }
  const driver = await prisma.driver.findUnique({
    where: {
      id: data.driverId,
    },
  });

  if (!driver) {
    throw new Error("Motorista não encontrado");
  }

  if (driver.capacity < freight.weight) {
    throw new Error(
      "A capacidade do caminhão é insuficiente para o peso deste frete",
    );
  }

  const activeFreight = await prisma.freight.findFirst({
    where: {
      driverId: data.driverId,
      status: "SELECIONADO",
    },
  });

  if (activeFreight) {
    throw new Error(
      "Este motorista já possui um frete aguardando confirmação",
    );
  }

  const [updatedFreight] = await prisma.$transaction([
    prisma.freight.update({
      where: {
        id: freightId,
      },
      data: {
        driverId: data.driverId,
        status: "SELECIONADO",
      },
    }),
    prisma.interest.update({
      where: {
        freightId_driverId: {
          freightId,
          driverId: data.driverId,
        },
      },
      data: {
        status: "ACEITO",
      },
    }),
  ]);

  return serializeFreightValue(updatedFreight);
}

export async function confirmFreight(
  freightId: number,
  driverId: number,
) {
  const freight = await prisma.freight.findUnique({
    where: {
      id: freightId,
    },
  });

  if (!freight) {
    throw new Error("Frete não encontrado");
  }

  if (freight.status !== "SELECIONADO") {
    throw new Error(
      "Apenas fretes selecionados podem ser confirmados",
    );
  }

  if (freight.driverId !== driverId) {
    throw new Error(
      "Você não foi selecionado para este frete",
    );
  }

  const updatedFreight = await prisma.freight.update({
    where: {
      id: freightId,
    },
    data: {
      status: "FECHADO",
    },
  });

  return serializeFreightValue(updatedFreight);
}

export async function rejectFreight(
  freightId: number,
  driverId: number,
) {
  const freight = await prisma.freight.findUnique({
    where: {
      id: freightId,
    },
  });

  if (!freight) {
    throw new Error("Frete não encontrado");
  }

  if (freight.status !== "SELECIONADO") {
    throw new Error(
      "Apenas fretes selecionados podem ser recusados",
    );
  }

  if (freight.driverId !== driverId) {
    throw new Error(
      "Você não foi selecionado para este frete",
    );
  }


  const [updatedFreight] = await prisma.$transaction([
    prisma.freight.update({
      where: {
        id: freightId,
      },
      data: {
        driverId: null,
        status: "ABERTO",
      },
    }),
    prisma.interest.update({
      where: {
        freightId_driverId: {
          freightId,
          driverId,
        },
      },
      data: {
        status: "RECUSADO",
      },
    }),
  ]);

  return serializeFreightValue(updatedFreight);
}

export async function listFreightByDriver(driverId: number) {
  const freights = await prisma.freight.findMany({
    where: {
      driverId,
      status: {
        in: ["SELECIONADO", "FECHADO"],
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
