"use client";

import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/Button/Button";
import { Input } from "@/src/components/Input/Input";
import { Footer } from "../../components/Footer/Footer";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type {
  LoginResponse,
  UserRole,
} from "../../types/auth.types";
import {
  Description,
  Eyebrow,
  Field,
  Form,
  LoginContainer,
  TerminalCard,
  Title,
} from "./LoginPage.styles";



export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<UserRole>("motorista");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      toast.error("A URL da API não está configurada.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        credentials: "include",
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

      toast.success(data.message || "Login realizado com sucesso.");

      router.replace(
        data.role === "motorista"
          ? "/motorista/fretes"
          : "/despachante/fretes",
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Erro ao realizar o login.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <LoginContainer $role={role}>
      <TerminalCard>
        <Eyebrow>
          {role === "motorista" ? "ACESSO DO OPERADOR" : "CENTRAL DE OPERAÇÕES"}
        </Eyebrow>
        <Title>
          {role === "motorista"
            ? "TERMINAL DO MOTORISTA"
            : "TERMINAL DO DESPACHANTE"}
        </Title>
        <Description>
          {role === "motorista"
            ? "Acesse fretes compatíveis e mantenha sua rota em movimento."
            : "Publique fretes, acompanhe candidatos e coordene suas operações."}
        </Description>

        <RoleSelector
          variant="login"
          value={role}
          onChange={setRole}
        />

        <Form onSubmit={handleSubmit}>
          <Field>
            <label htmlFor="email">ID DO OPERADOR (EMAIL)</label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="operador@exemplo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>

          <Field>
            <label htmlFor="password">CÓDIGO DE ACESSO (SENHA)</label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="********"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "CONECTANDO..." : "INICIALIZAR CONEXÃO"}
          </Button>
        </Form>

        <Footer
          variant="login"
          message="AINDA NÃO POSSUI CONTA?"
          linkLabel="CRIAR CONTA"
          href="/register"
        />
      </TerminalCard>
    </LoginContainer>
  );
}
