import { render, screen } from "@/src/test-utils";
import { TerminalPanel } from "./TerminalPanel";

describe("TerminalPanel", () => {
    // Testa se o painel renderiza título, conteúdo e ação opcional.
    it("renders title, content and action", () => {
        // Arrange e Act
        render(
            <TerminalPanel
                title="Fretes ativos"
                action={<button type="button">Atualizar</button>}
            >
                <p>Você possui um frete aguardando confirmação.</p>
            </TerminalPanel>,
        );

        // Assert
        expect(
            screen.getByRole("heading", { name: "Fretes ativos" }),
        ).toBeInTheDocument();

        expect(
            screen.getByText("Você possui um frete aguardando confirmação."),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Atualizar" }),
        ).toBeInTheDocument();
    });
});