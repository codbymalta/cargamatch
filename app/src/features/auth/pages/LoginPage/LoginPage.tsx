"use client";

import { useState } from "react";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type { UserRole } from "./LoginPage.types";
import { Button } from "@/src/components/Button/Button";
import { Input } from "@/src/components/Input/Input";
import { Footer } from "../../components/Footer/Footer";
import {
  Field,
  Form,
  Title,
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
      <Title>LOGIN DO TERMINAL</Title>
      <RoleSelector value={role} onChange={setRole} />

      <Form onSubmit={handleSubmit}>
        <Field>
          <label htmlFor="email">ID DO OPERADOR (EMAIL)</label>
          <Input
            id="email"
            type="email"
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
            type="password"
            placeholder="********"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Field>

        <Button type="submit">INICIALIZAR CONEXÃO</Button>
      </Form>
      <Footer
        message="OPERADOR JÁ REGISTRADO?"
        linkLabel="SOLICITAR CADASTRO"
        href="/register"
      />
    </AuthLayout>

  );
}