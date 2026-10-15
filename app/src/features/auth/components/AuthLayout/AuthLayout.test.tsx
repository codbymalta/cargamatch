import { render, screen } from "@/src/test-utils";
import { AuthLayout } from "./AuthLayout";

describe("AuthLayout", () => {
    // Testa se o layout de login renderiza seu conteúdo filho.
    it("renders children with login size", () => {
        // Arrange e Act
        render(
            <AuthLayout size="login">
                <h1>Login do terminal</h1>
            </AuthLayout>,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: "Login do terminal",
            }),
        ).toBeInTheDocument();
    });

    // Testa se o layout de cadastro renderiza seu conteúdo filho.
    it("renders children with register size", () => {
        // Arrange e Act
        render(
            <AuthLayout size="register">
                <h1>Cadastro de operador</h1>
            </AuthLayout>,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: "Cadastro de operador",
            }),
        ).toBeInTheDocument();
    });
});