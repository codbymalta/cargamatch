"use client";

import React, { useState } from "react";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type {
  LoginResponse,
  UserRole,
} from "../../types/auth.types";
import { Button } from "@/src/components/Button/Button";
import { Input } from "@/src/components/Input/Input";
import { Footer } from "../../components/Footer/Footer";
import { TerminalHeader } from "../../components/TerminalHeader/TerminalHeader";
import { FormField } from "@/src/components/FormField/FormField";
import {
  Form,
} from "./LoginPage.styles";
import { AuthLayout } from "../../components/AuthLayout/AuthLayout";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL;


export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<UserRole>("motorista");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!API_URL) {
      alert("A URL da API não está configurada");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role,
        }),
      });

      const data: LoginResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Não foi possível realizar o login.");
      }

      sessionStorage.setItem("cargamatch_token", data.token);
      sessionStorage.setItem("cargamatch_role", data.role);

      alert("Login realizado com sucesso.");

      router.replace(
        data.role === "motorista"
          ? "/motorista/fretes"
          : "/despachante/fretes",
      );


      alert("Login realizado com sucesso.");
    } catch (error) {
      alert(
        error instanceof Error ? error.message : "Erro ao realizar o login.",
      );
    } finally {
      setIsSubmitting(false);
    }

  }
  return (
    <AuthLayout size="login">
      <TerminalHeader
        icon="arrow_forward_ios"
        title="LOGIN DO TERMINAL"
        variant="login" />
      <RoleSelector variant="login" value={role} onChange={setRole} />

      <Form onSubmit={handleSubmit}>
        <FormField label="ID DO OPERADOR (EMAIL)" htmlFor="email">
          <Input
            id="email"
            type="email"
            placeholder="operador@exemplo.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </FormField>

        <FormField label="CÓDIGO DE ACESSO" htmlFor="password">
          <Input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </FormField>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "CONECTANDO..." : "INICIALIZAR CONEXÃO"}
        </Button>
      </Form>
      <Footer
        variant="login"
        message="OPERADOR NÃO REGISTRADO?"
        linkLabel="SOLICITAR CADASTRO"
        href="/register"
      />
    </AuthLayout>

  );
}
