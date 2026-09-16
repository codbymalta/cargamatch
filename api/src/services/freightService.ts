import prisma from "../database/prismaClient";
import type { CreateFreightInput } from "../types/domain";

export function createFreight(data: CreateFreightInput, dispatcherId: number) {
  return prisma.freight.create({
    data: {
      ...data,
      containerQuantity: Number(data.containerQuantity),
      weight: Number(data.weight),
      value: Number(data.value),
      deadline: new Date(data.deadline),
      status: "ABERTO",
      dispatcherId,
    },
  });
}

export function listFreights() {
  return prisma.freight.findMany({
    include: {
      dispatcher: {
        select: { id: true, companyName: true, cnpj: true, email: true, phone: true, createdAt: true, updatedAt: true },
      },
    },
  });
}
