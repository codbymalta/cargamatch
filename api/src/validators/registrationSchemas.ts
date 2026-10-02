import { z } from "zod";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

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