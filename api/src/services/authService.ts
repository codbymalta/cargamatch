import bcrypt from "bcryptjs";
import prisma from "../database/prismaClient.js";
import type { LoginInput } from "../types/domain.js";
import generateToken from "../utils/generateToken.js";

export async function login(data: LoginInput) {
  const userFound = data.role === "motorista"
    ? await prisma.driver.findUnique({ where: { email: data.email } })
    : await prisma.dispatcher.findUnique({ where: { email: data.email } });

  if (!userFound || !(await bcrypt.compare(data.password, userFound.password))) {
    throw new Error("Email, senha ou perfil inválidos");
  }

  const { password: _password, ...user } = userFound;
  const token = generateToken({ id: user.id, email: user.email, role: data.role });

  return { user, role: data.role, token };
}
