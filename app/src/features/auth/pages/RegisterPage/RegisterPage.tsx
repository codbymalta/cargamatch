"use client";

import { useState } from "react";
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

export default function RegisterPage() {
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

            alert(`Cadastrado com sucesso: ${data[resultKey][successField]}`);

            resetForm();
        } catch (error) {
            console.error(error);
            alert(error instanceof Error ? error.message : "Erro ao realizar o cadastro.");
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (role === "motorista") {
            if (driverData.password !== driverData.confirmPassword) {
                alert("As senhas não coincidem");
                return;
            }

            const payload = {
                name: driverData.name,
                email: driverData.email,
                cnh: driverData.cnh,
                city: driverData.city,
                truckType: driverData.truckType,
                plate: driverData.plate,
                renavam: driverData.renavam,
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
                alert("As senhas não coincidem");
                return;
            }

            const payload = {
                companyName: dispatcherData.companyName,
                cnpj: dispatcherData.cnpj,
                email: dispatcherData.email,
                phone: dispatcherData.phone,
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
                                    type="email"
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
                            <FormField label="CNH" htmlFor="cnh">
                                <Input
                                    id="cnh"
                                    inputMode="numeric"
                                    pattern="[0-9]{11}"
                                    maxLength={11}
                                    placeholder="Digite seu número de registro"
                                    value={driverData.cnh}
                                    onChange={(e) =>
                                        handleDriverFieldChange("cnh", e.target.value)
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
                                </Select>
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="RENAVAM" htmlFor="renavam">
                                <Input
                                    id="renavam"
                                    inputMode="numeric"
                                    pattern="[0-9]{11}"
                                    maxLength={11}
                                    placeholder="Digite seu código RENAVAM"
                                    value={driverData.renavam}
                                    onChange={(e) =>
                                        handleDriverFieldChange("renavam", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Placa" htmlFor="plate">
                                <Input
                                    id="plate"
                                    placeholder="Digite o número da placa"
                                    maxLength={8}
                                    pattern="^[A-Za-z]{3}-?[0-9][A-Za-z0-9][0-9]{2}$"
                                    value={driverData.plate}
                                    onChange={(e) =>
                                        handleDriverFieldChange("plate", e.target.value)
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="Código de acesso" htmlFor="password">
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Mín 8 caracteres"
                                    minLength={8}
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
                                    type="password"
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

                            <FormField label="CNPJ" htmlFor="cnpj">
                                <Input
                                    id="cnpj"
                                    placeholder="00000000000000"
                                    inputMode="numeric"
                                    pattern="[0-9]{14}"
                                    maxLength={14}
                                    value={dispatcherData.cnpj}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("cnpj", e.target.value)
                                    }
                                    required
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="E-mail" htmlFor="dispatcherEmail">
                                <Input
                                    id="dispatcherEmail"
                                    type="email"
                                    placeholder="email@empresa.com"
                                    value={dispatcherData.email}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("email", e.target.value)
                                    }
                                    required
                                />
                            </FormField>

                            <FormField label="Telefone/celular" htmlFor="phone">
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="(00) 00000-0000"
                                    maxLength={15}
                                    required
                                    value={dispatcherData.phone}
                                    onChange={(e) =>
                                        handleDispatcherFieldChange("phone", e.target.value)
                                    }
                                />
                            </FormField>
                        </FormRow>

                        <FormRow>
                            <FormField label="Código de acesso" htmlFor="dispatcherPassword">
                                <Input
                                    id="dispatcherPassword"
                                    type="password"
                                    placeholder="Mín 8 caracteres"
                                    minLength={8}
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
                                    type="password"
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
