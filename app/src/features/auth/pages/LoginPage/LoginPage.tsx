"use client";

import { Button } from "@/src/components/Button/Button";
import { Input } from "@/src/components/Input/Input";
import {
  Field,
  Form,
  LoginContainer,
  TerminalCard,
  Title,
} from "./LoginPage.styles";

export default function LoginPage() {
  return (
    <LoginContainer>
      <TerminalCard>
        <Title>LOGIN DO TERMINAL</Title>

        <Form>
          <Field>
            <label htmlFor="email">ID DO OPERADOR (EMAIL)</label>
            <Input
              id="email"
              type="email"
              placeholder="operador@exemplo.com"
              required
            />
          </Field>

          <Field>
            <label htmlFor="password">CÓDIGO DE ACESSO (SENHA)</label>
            <Input
              id="password"
              type="password"
              placeholder="********"
              required
            />
          </Field>

          <Button type="submit">INICIALIZAR CONEXÃO</Button>
        </Form>
      </TerminalCard>
    </LoginContainer>
  );
}