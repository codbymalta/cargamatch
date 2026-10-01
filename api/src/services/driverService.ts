import bcrypt from "bcryptjs";
import prisma from "../database/prismaClient";
import type { CreateDriverInput } from "../types/domain";

const driverSelect = {
  id: true,
  name: true,
  cnh: true,
  email: true,
  city: true,
  truckType: true,
  plate: true,
  renavam: true,
  capacity: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function createDriver(data: CreateDriverInput) {
  const password = await bcrypt.hash(data.password, 10);

  return prisma.driver.create({
    data: { ...data, password, capacity: Number(data.capacity) },
    select: driverSelect,
  });
}

export function listDrivers() {
  return prisma.driver.findMany({ select: driverSelect });
}
