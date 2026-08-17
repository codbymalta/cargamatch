"use client";

import { useState } from "react";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type { UserRole } from "../LoginPage/LoginPage.types";
import { DriverRegisterFormData, DispatcherRegisterFormData } from "./RegisterPage.types";
import { Input } from "@/src/components/Input/Input";
import { Button } from "@/src/components/Button/Button";
import {
    RegisterCard,
    RegisterContainer,
    Header,
    HeaderTitle,
    Title,
    ProgressInfo,
    ProgressBar,
    ProgressFill,
    Form,
    FormRow,
    Field,
    Footer,
    FooterText,
    FooterLink,
} from "./RegisterPage.styles";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialDriverData: DriverRegisterFormData = {
    name: "",
    email: "",
    cnh: "",
    city: "",
    truckType: "",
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

            const { confirmPassword, ...rest } = driverData;

            submitToApi(
                "drivers",
                { ...rest, capacity: Number(driverData.capacity) },
                "driver",
                "name",
                () => setDriverData(initialDriverData),
            );
        } else {
            if (dispatcherData.password !== dispatcherData.confirmPassword) {
                alert("As senhas não coincidem");
                return;
            }

            const { confirmPassword, ...payload } = dispatcherData;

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
        <RegisterContainer>
            <RegisterCard>
                <Header>
                    <HeaderTitle>
                        <span className="material-icons">check_box</span>
                        <Title>NOVO REGISTRO</Title>
                    </HeaderTitle>

                    <ProgressInfo>
                        <p>CONCLUSÃO DE DADOS</p>
                        <span>{progress}%</span>
                    </ProgressInfo>
                </Header>

                <ProgressBar>
                    <ProgressFill $percentage={progress} />
                </ProgressBar>

                <RoleSelector value={role} onChange={setRole} />

                <Form onSubmit={handleSubmit}>
                    {role === "motorista" ? (
                        <>
                            <FormRow>
                                <Field>
                                    <label htmlFor="name">Nome completo</label>
                                    <Input
                                        id="name"
                                        value={driverData.name}
                                        onChange={(e) =>
                                            handleDriverFieldChange("name", e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="email">ID do operador (email)</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={driverData.email}
                                        onChange={(e) =>
                                            handleDriverFieldChange("email", e.target.value)
                                        }
                                        required
                                    />
                                </Field>
                            </FormRow>

                            <FormRow>
                                <Field>
                                    <label htmlFor="cnh">CNH</label>
                                    <Input
                                        id="cnh"
                                        value={driverData.cnh}
                                        onChange={(e) =>
                                            handleDriverFieldChange("cnh", e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="city">Cidade base</label>
                                    <Input
                                        id="city"
                                        value={driverData.city}
                                        onChange={(e) =>
                                            handleDriverFieldChange("city", e.target.value)
                                        }
                                        required
                                    />
                                </Field>
                            </FormRow>

                            <FormRow>
                                <Field>
                                    <label htmlFor="truckType">Modelo do veículo</label>
                                    <Input
                                        id="truckType"
                                        value={driverData.truckType}
                                        onChange={(e) =>
                                            handleDriverFieldChange("truckType", e.target.value)
                                        }
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="capacity">Capacidade máxima (toneladas)</label>
                                    <Input
                                        id="capacity"
                                        type="number"
                                        value={driverData.capacity}
                                        onChange={(e) =>
                                            handleDriverFieldChange("capacity", e.target.value)
                                        }
                                    />
                                </Field>
                            </FormRow>

                            <FormRow>
                                <Field>
                                    <label htmlFor="password">Código de acesso (senha)</label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Mín 8 caracteres"
                                        value={driverData.password}
                                        onChange={(e) =>
                                            handleDriverFieldChange("password", e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="confirmPassword">Verificar código</label>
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
                                </Field>
                            </FormRow>
                        </>
                    ) : (
                        <>
                            <FormRow>
                                <Field>
                                    <label htmlFor="companyName">Nome da empresa</label>
                                    <Input
                                        id="companyName"
                                        value={dispatcherData.companyName}
                                        onChange={(e) =>
                                            handleDispatcherFieldChange(
                                                "companyName",
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="cnpj">ID de registro (CNPJ)</label>
                                    <Input
                                        id="cnpj"
                                        placeholder="00.000.000/0000-00"
                                        value={dispatcherData.cnpj}
                                        onChange={(e) =>
                                            handleDispatcherFieldChange("cnpj", e.target.value)
                                        }
                                        required
                                    />
                                </Field>
                            </FormRow>

                            <FormRow>
                                <Field>
                                    <label htmlFor="dispatcherEmail">Email de despacho</label>
                                    <Input
                                        id="dispatcherEmail"
                                        type="email"
                                        value={dispatcherData.email}
                                        onChange={(e) =>
                                            handleDispatcherFieldChange("email", e.target.value)
                                        }
                                        required
                                    />
                                </Field>

                                <Field>
                                    <label htmlFor="phone">Canal de comunicação</label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        placeholder="(00) 00000-0000"
                                        value={dispatcherData.phone}
                                        onChange={(e) =>
                                            handleDispatcherFieldChange("phone", e.target.value)
                                        }
                                    />
                                </Field>
                            </FormRow>

                            <FormRow>
                                <Field>
                                    <label htmlFor="dispatcherPassword">Código de acesso</label>
                                    <Input
                                        id="dispatcherPassword"
                                        type="password"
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
                                </Field>

                                <Field>
                                    <label htmlFor="dispatcherConfirmPassword">
                                        Verificar código
                                    </label>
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
                                </Field>
                            </FormRow>
                        </>
                    )}

                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "ENVIANDO REGISTRO..." : "ENVIAR REGISTRO"}
                    </Button>
                </Form>

                <Footer>
                    <FooterText>JÁ REGISTRADO?</FooterText>
                    <FooterLink href="/login">VOLTAR AO TERMINAL DE LOGIN</FooterLink>
                </Footer>
            </RegisterCard>
        </RegisterContainer>
    );
}