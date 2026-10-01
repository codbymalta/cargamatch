import bcrypt from "bcryptjs";
import prisma from "../database/prismaClient";
import type { CreateDispatcherInput } from "../types/domain";

const dispatcherSelect = {
  id: true,
  companyName: true,
  cnpj: true,
  email: true,
  phone: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function createDispatcher(data: CreateDispatcherInput) {
  const password = await bcrypt.hash(data.password, 10);

  return prisma.dispatcher.create({
    data: { ...data, password },
    select: dispatcherSelect,
  });
}

export function listDispatchers() {
  return prisma.dispatcher.findMany({ select: dispatcherSelect });
}
