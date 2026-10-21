"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type { UserRole } from "../../types/auth.types";
import { DriverRegisterFormData, DispatcherRegisterFormData } from "./RegisterPage.types";
import { Input } from "@/src/components/Input/Input";
import { Button } from "@/src/components/Button/Button";
import { Footer } from "../../components/Footer/Footer";
import { TerminalHeader } from "../../components/TerminalHeader/TerminalHeader";
import { FormField } from "@/src/components/FormField/FormField";
import { ProgressBar } from "@/src/components/ProgressBar/ProgressBar";
import { Select } from "@/src/components/Select/Select";
import {
    ProgressInfo,
    Form,
    FormRow,
    ProgressContainer,
} from "./RegisterPage.styles";
import { AuthLayout } from "../../components/AuthLayout/AuthLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialDriverData: DriverRegisterFormData = {
    name: "",
    email: "",
    cnh: "",
    city: "",
    truckType: "",
    plate: "",
    renavam: "",
    capacity: "",
    password: "",
    confirmPassword: "",
};

const initialDispatcherData: DispatcherRegisterFormData = {
    companyName: "",
    cnpj: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
};

function onlyDigits(value: string) {
    return value.replace(/\D/g, "");
}

function formatCnpj(value: string) {
    const digits = onlyDigits(value).slice(0, 14);

    return digits
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d)/, ".$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2");
}

function formatPhone(value: string) {
    const digits = onlyDigits(value).slice(0, 11);

    if (digits.length <= 2) {
        return digits.replace(/^(\d{0,2})$/, "($1");
    }

    if (digits.length <= 6) {
        return digits.replace(/^(\d{2})(\d{0,4})$/, "($1) $2");
    }

    return digits.replace(/^(\d{2})(\d{4,5})(\d{0,4})$/, "($1) $2-$3");
}

function formatPlate(value: string) {
    const characters = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 7);

    return characters.length > 3
        ? `${characters.slice(0, 3)}-${characters.slice(3)}`
        : characters;
}

export default function RegisterPage() {
    const router = useRouter();
    const [role, setRole] = useState<UserRole>("motorista");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [driverData, setDriverData] = useState<DriverRegisterFormData>(initialDriverData);
    const [dispatcherData, setDispatcherData] =
        useState<DispatcherRegisterFormData>(initialDispatcherData);

    function handleDriverFieldChange(field: keyof DriverRegisterFormData, value: string) {
        setDriverData((prev) => ({ ...prev, [field]: value }));
    }

    function handleDispatcherFieldChange(
        field: keyof DispatcherRegisterFormData,
        value: string,
    ) {
        setDispatcherData((prev) => ({ ...prev, [field]: value }));
    }

    function getProgress() {
        const activeData = role === "motorista" ? driverData : dispatcherData;
        const values = Object.values(activeData);
        const filled = values.filter((value) => value.trim() !== "").length;
        return values.length > 0 ? Math.round((filled / values.length) * 100) : 0;
    }

    const progress = getProgress();

    async function submitToApi(
        endpoint: "drivers" | "dispatchers",
        payload: Record<string, unknown>,
        resultKey: "driver" | "dispatcher",
        successField: string,
        resetForm: () => void,
    ) {
        try {
            setIsSubmitting(true);

            const response = await fetch(`${API_URL}/${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `Erro ao cadastrar em /${endpoint}`);
            }

            toast.success(
                `Cadastrado com sucesso: ${data[resultKey][successField]}`,
            );

            resetForm();
            router.replace("/login");
        } catch (error) {
            console.error(error);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Erro ao realizar o cadastro.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (role === "motorista") {
            if (driverData.password !== driverData.confirmPassword) {
                toast.error("As senhas não coincidem");
                return;
            }

            const payload = {
                name: driverData.name,
                email: driverData.email,
                cnh: onlyDigits(driverData.cnh),
                city: driverData.city,
                truckType: driverData.truckType,
                plate: driverData.plate,
                renavam: onlyDigits(driverData.renavam),
                capacity: Number(driverData.capacity),
                password: driverData.password,
            };

            submitToApi(
                "drivers",
                { ...payload },
                "driver",
                "name",
                () => setDriverData(initialDriverData),
            );
        } else {
            if (dispatcherData.password !== dispatcherData.confirmPassword) {
                toast.error("As senhas não coincidem");
                return;
            }

            const payload = {
                companyName: dispatcherData.companyName,
                cnpj: onlyDigits(dispatcherData.cnpj),
                email: dispatcherData.email,
                phone: onlyDigits(dispatcherData.phone),
                password: dispatcherData.password,
            };

            submitToApi(
                "dispatchers",
                payload,
                "dispatcher",
                "companyName",
                () => setDispatcherData(initialDispatcherData),
            );
        }
    }

    return (
        <AuthLayout size="register">
            <TerminalHeader
                icon="check_box"
                title="NOVO REGISTRO"
                variant="register">

                <ProgressInfo>
                    <p>CONCLUSÃO DE DADOS</p>
                    <span>{progress}%</span>
                </ProgressInfo>
            </TerminalHeader>

            <ProgressContainer>
                <ProgressBar value={progress} />
            </ProgressContainer>

            <RoleSelector variant="register" value={role} onChange={setRole} />

            <Form onSubmit={handleSubmit}>
                {role === "motorista" ? (
                    <>
                        <FormRow>
                            <FormField label="Nome completo" htmlFor="name">
                                <Input
                                    id="name"
                                    placeholder="Digite seu nome"
                                    value={driverData.name}
                                    onChange={(e) =>
                                        handleDriverFieldChange("name", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="E-mail do operador" htmlFor="email">
                                <Input
                                    id="email"
                                    name="driverEmail"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="motorista@rede.com"
                                    value={driverData.email}
                                    onChange={(e) =>
                                        handleDriverFieldChange("email", e.target.value)
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="CNH (11 DÍGITOS)" htmlFor="cnh">
                                <Input
                                    id="cnh"
                                    inputMode="numeric"
                                    pattern="[0-9]{11}"
                                    maxLength={11}
                                    placeholder="00000000000"
                                    value={driverData.cnh}
                                    onChange={(e) =>
                                        handleDriverFieldChange(
                                            "cnh",
                                            onlyDigits(e.target.value).slice(0, 11),
                                        )
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Cidade base" htmlFor="city">
                                <Select
                                    id="city"
                                    value={driverData.city}
                                    onChange={(e) => handleDriverFieldChange("city", e.target.value)}
                                    required
                                >
                                    <option value="">Selecione uma cidade inicial</option>
                                    <option value="Rio de Janeiro">Rio de Janeiro</option>
                                    <option value="São Paulo">São Paulo</option>
                                    <option value="Belo Horizonte">Belo Horizonte</option>
                                    <option value="Curitiba">Curitiba</option>
                                    <option value="Porto Alegre">Porto Alegre</option>
                                    <option value="Salvador">Salvador</option>
                                </Select>
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="Modelo do veículo" htmlFor="truckType">
                                <Input
                                    id="truckType"
                                    placeholder="Digite o tipo de caminhão"
                                    value={driverData.truckType}
                                    onChange={(e) =>
                                        handleDriverFieldChange("truckType", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Capacidade máxima (Toneladas)" htmlFor="capacity">
                                <Select
                                    id="capacity"
                                    value={driverData.capacity}
                                    onChange={(e) => handleDriverFieldChange("capacity", e.target.value)}
                                    required
                                >
                                    <option value="">Selecione a quantidade limite</option>
                                    <option value="6000">Até 6 toneladas</option>
                                    <option value="10000">Até 10 toneladas</option>
                                    <option value="13500">Até 13,5 toneladas</option>
                                    <option value="20000">Até 20 toneladas</option>
                                    <option value="30000">Até 30 toneladas</option>
                                    <option value="40000">Até 40 toneladas</option>
                                    <option value="50000">Até 50 toneladas</option>
                                    <option value="60000">Até 60 toneladas</option>
                                </Select>
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="RENAVAM (11 DÍGITOS)" htmlFor="renavam">
                                <Input
                                    id="renavam"
                                    inputMode="numeric"
                                    pattern="[0-9]{11}"
                                    maxLength={11}
                                    placeholder="00000000000"
                                    value={driverData.renavam}
                                    onChange={(e) =>
                                        handleDriverFieldChange(
                                            "renavam",
                                            onlyDigits(e.target.value).slice(0, 11),
                                        )
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="PLACA (AAA-0A00)" htmlFor="plate">
                                <Input
                                    id="plate"
                                    placeholder="ABC-1D23"
                                    maxLength={8}
                                    pattern="^[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}$"
                                    value={driverData.plate}
                                    onChange={(e) =>
                                        handleDriverFieldChange("plate", formatPlate(e.target.value))
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="Código de acesso" htmlFor="password">
                                <Input
                                    id="password"
                                    name="driverPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Mín 8 caracteres"
                                    value={driverData.password}
                                    onChange={(e) =>
                                        handleDriverFieldChange("password", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Repita o código" htmlFor="confirmPassword">
                                <Input
                                    id="confirmPassword"
                                    name="driverConfirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Repetir código"
                                    value={driverData.confirmPassword}
                                    onChange={(e) =>
                                        handleDriverFieldChange(
                                            "confirmPassword",
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>
                    </>
                ) : (
                    <>
                        <FormRow>
                            <FormField label="Nome da empresa" htmlFor="companyName">
                                <Input
                                    id="companyName"
                                    placeholder="Digite o nome da empresa"
                                    value={dispatcherData.companyName}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange(
                                            "companyName",
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="CNPJ (00.000.000/0000-00)" htmlFor="cnpj">
                                <Input
                                    id="cnpj"
                                    placeholder="00.000.000/0000-00"
                                    inputMode="numeric"
                                    pattern="[0-9]{2}\.[0-9]{3}\.[0-9]{3}/[0-9]{4}-[0-9]{2}"
                                    maxLength={18}
                                    value={dispatcherData.cnpj}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("cnpj", formatCnpj(e.target.value))
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="E-mail" htmlFor="dispatcherEmail">
                                <Input
                                    id="dispatcherEmail"
                                    name="dispatcherEmail"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="email@empresa.com"
                                    value={dispatcherData.email}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("email", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="TELEFONE ((00) 00000-0000)" htmlFor="phone">
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="(00) 00000-0000"
                                    inputMode="numeric"
                                    pattern="\([0-9]{2}\) [0-9]{4,5}-[0-9]{4}"
                                    maxLength={15}
                                    value={dispatcherData.phone}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("phone", formatPhone(e.target.value))
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="Código de acesso" htmlFor="dispatcherPassword">
                                <Input
                                    id="dispatcherPassword"
                                    name="dispatcherPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Mín 8 caracteres"
                                    value={dispatcherData.password}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange(
                                            "password",
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Repita o código" htmlFor="dispatcherConfirmPassword">


                                <Input
                                    id="dispatcherConfirmPassword"
                                    name="dispatcherConfirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Repetir código"
                                    value={dispatcherData.confirmPassword}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange(
                                            "confirmPassword",
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>
                    </>
                )}

                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "ENVIANDO REGISTRO..." : "ENVIAR REGISTRO"}
                </Button>
            </Form>

            <Footer
                variant="register"
                message="JÁ REGISTRADO?"
                linkLabel="VOLTAR AO TERMINAL DE LOGIN"
                href="/login"
            />
        </AuthLayout>
    );
}
