import { z } from "zod";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

function hasAtMostTwoDecimalPlaces(value: number) {
    const cents = value * 100;
    return Math.abs(cents - Math.round(cents)) < 0.0000001;
}

function isFutureDate(value: string) {
    const deadline = new Date(`${value}T00:00:00`);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return deadline > today;
}

export const createDriverSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "O nome deve ter ao menos 3 caracteres."),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Informe um e-mail válido"),

    cnh: z
        .string()
        .transform(onlyDigits)
        .pipe(z.string().regex(/^\d{11}$/, "A CNH deve ter 11 digitos.")),

    password: z
        .string()
        .min(8, "A senha deve ter ao menos 8 caracteres."),

    city: z
        .string()
        .trim()
        .min(2, "Informe a cidade base."),

    truckType: z
        .string()
        .trim()
        .min(2, "Informe o modelo do veículo."),

    plate: z
        .string()
        .trim()
        .toUpperCase()
        .regex(
            /^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/,
            "Informe uma placa válida.",
        ),

    renavam: z
        .string()
        .transform(onlyDigits)
        .pipe(
            z.string().regex(
                /^\d{11}$/,
                "O RENAVAM deve ter 11 dígitos.",
            ),
        ),

    capacity: z
        .coerce
        .number()
        .int("A capacidade deve ser um número inteiro.")
        .positive("A capacidade deve ser maior que zero."),

})

export const createDispatcherSchema = z.object({
    companyName: z
        .string()
        .trim()
        .min(2, "Informe o nome da empresa."),

    cnpj: z
        .string()
        .transform(onlyDigits)
        .pipe(z.string().regex(/^\d{14}$/, "O CNPJ deve ter 14 dígitos.")),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Informe um e-mail válido."),

    phone: z
        .string()
        .transform(onlyDigits)
        .pipe(
            z.string().regex(
                /^\d{10,11}$/,
                "O telefone deve ter 10 ou 11 dígitos.",
            ),
        ),

    password: z
        .string()
        .min(8, "A senha deve ter ao menos 8 caracteres."),
});

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Informe um e-mail válido."),

    password: z
        .string()
        .min(1, "Informe a senha."),

    role: z.enum(
        ["motorista", "despachante"],
        "Informe um perfil válido.",
    ),
});

export const createFreightSchema = z.object({
    origin: z
        .string()
        .trim()
        .min(2, "Informe a origem do frete."),

    destination: z
        .string()
        .trim()
        .min(2, "Informe o destino do frete."),

    cargoType: z
        .string()
        .trim()
        .min(2, "Informe o tipo de carga."),

    containerType: z
        .string()
        .trim()
        .min(2, "Informe o tipo de contêiner."),

    containerQuantity: z
        .coerce
        .number()
        .int("A quantidade de contêineres deve ser um número inteiro.")
        .positive("A quantidade de contêineres deve ser maior que zero"),

    weight: z
        .coerce
        .number()
        .int("O peso deve ser um número inteiro em quilogramas")
        .positive("O peso deve ser maior que zero."),

    value: z
        .coerce
        .number()
        .positive("O valor do frete deve ser maior que zero.")
        .refine(
            hasAtMostTwoDecimalPlaces,
            "O valor do frete deve ter no máximo duas casas decimais.",
        ),

    deadline: z
        .string()
        .pipe(z.iso.date("Informe uma data válida no formato AAAA-MM-DD."))
        .refine(
            isFutureDate,
            "O prazo de entrega deve ser uma data futura.",
        ),
});

export const updateFreightSchema = createFreightSchema;

export const createInterestSchema = z.object({
    freightId: z
        .coerce
        .number({
            error: "O identificador do frete deve ser um número inteiro.",
        })
        .int("O identificador do frete deve ser um número inteiro.")
        .positive("O identificador do frete deve ser maior que zero."),
});

export const selectDriverSchema = z.object({
    driverId: z
        .coerce
        .number({
            error: "O identificador do motorista deve ser um número inteiro.",
        })
        .int("O identificador do motorista deve ser um número inteiro.")
        .positive("O identificador do motorista deve ser maior que zero."),
});

export const routeIdSchema = z.object({
    id: z
        .coerce
        .number({
            error: "O identificador deve ser um número inteiro.",
        })
        .int("O identificador deve ser um número inteiro.")
        .positive("O identificador deve ser maior que zero."),
});
