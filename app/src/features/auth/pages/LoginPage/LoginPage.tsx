"use client";

import { useState } from "react";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type { UserRole } from "../../types/auth.types";
import { Button } from "@/src/components/Button/Button";
import { Input } from "@/src/components/Input/Input";
import { Footer } from "../../components/Footer/Footer";
import { TerminalHeader } from "../../components/TerminalHeader/TerminalHeader";
import { FormField } from "@/src/components/FormField/FormField";
import {
  Form,
} from "./LoginPage.styles";
import { AuthLayout } from "../../components/AuthLayout/AuthLayout";

export default function LoginPage() {
  const [role, setRole] = useState<UserRole>("motorista");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log({
      role,
      email,
      password,
    });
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

        <Button type="submit">INICIALIZAR CONEXÃO</Button>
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
