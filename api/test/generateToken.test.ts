import jwt from "jsonwebtoken";
import { describe, expect, it } from "vitest";
import generateToken from "../src/utils/generateToken.js";

describe("generateToken", () => {
  it("signs a token containing the authenticated user identity", () => {
    const token = generateToken({
      id: 1,
      email: "motorista@teste.com",
      role: "motorista",
    });

    expect(jwt.verify(token, process.env.JWT_SECRET as string)).toMatchObject({
      id: 1,
      email: "motorista@teste.com",
      role: "motorista",
    });
  });

  it("fails safely when the signing secret is not configured", () => {
    const secret = process.env.JWT_SECRET;
    delete process.env.JWT_SECRET;

    expect(() =>
      generateToken({ id: 1, email: "motorista@teste.com", role: "motorista" }),
    ).toThrow("JWT_SECRET não configurado");

    process.env.JWT_SECRET = secret;
  });
});
