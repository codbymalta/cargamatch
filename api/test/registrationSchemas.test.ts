import { describe, expect, it } from "vitest";
import { createFreightSchema } from "../src/validators/registrationSchemas.js";

const validFreight = {
  origin: "Rio Grande",
  destination: "Porto Alegre",
  cargoType: "Carga geral",
  containerType: "40 pés",
  containerQuantity: 1,
  weight: 20_000,
  value: 2_500.5,
  deadline: "2099-12-20",
};

describe("createFreightSchema", () => {
  it("accepts a future deadline and a BRL value with two decimal places", () => {
    expect(createFreightSchema.safeParse(validFreight).success).toBe(true);
  });

  it("accepts a common value with two decimal places", () => {
    expect(
      createFreightSchema.safeParse({ ...validFreight, value: 1.15 }).success,
    ).toBe(true);
  });

  it("rejects a past or invalid deadline", () => {
    expect(
      createFreightSchema.safeParse({ ...validFreight, deadline: "2020-01-01" })
        .success,
    ).toBe(false);
    expect(
      createFreightSchema.safeParse({ ...validFreight, deadline: "2099-02-30" })
        .success,
    ).toBe(false);
  });

  it("rejects a value with more than two decimal places", () => {
    expect(
      createFreightSchema.safeParse({ ...validFreight, value: 2500.505 }).success,
    ).toBe(false);
  });
});
