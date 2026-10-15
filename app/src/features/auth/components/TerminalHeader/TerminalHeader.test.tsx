import { render, screen } from "@/src/test-utils";
import { TerminalHeader } from "./TerminalHeader";

describe("TerminalHeader", () => {
    // Testa se o cabeçalho de login exibe ícone, título e conteúdo opcional.
    it("renders login header content", () => {
        // Arrange e Act
        render(
            <TerminalHeader
                icon="local_shipping"
                title="Login do terminal"
                variant="login"
            >
                <button type="button">Voltar</button>
            </TerminalHeader>,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: "Login do terminal",
            }),
        ).toBeInTheDocument();

        expect(screen.getByText("local_shipping")).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Voltar" }),
        ).toBeInTheDocument();
    });

    // Testa se o cabeçalho também renderiza corretamente na variação de cadastro.
    it("renders register header content", () => {
        // Arrange e Act
        render(
            <TerminalHeader
                icon="person_add"
                title="Cadastro de operador"
                variant="register"
            />,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: "Cadastro de operador",
            }),
        ).toBeInTheDocument();

        expect(screen.getByText("person_add")).toBeInTheDocument();
    });
});