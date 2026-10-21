import bcrypt from "bcryptjs";
import prisma from "../database/prismaClient.js";
import type { CreateDispatcherInput } from "../types/domain.js";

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
