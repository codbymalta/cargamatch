import jwt from "jsonwebtoken";
import type { AuthenticatedUser } from "../types/domain.js";

function generateToken(user: AuthenticatedUser): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET não configurado");
  }

  return jwt.sign(user, secret, { expiresIn: "1d" });
}

export default generateToken;
