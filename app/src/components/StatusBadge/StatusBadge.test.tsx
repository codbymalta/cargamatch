import { render, screen } from "@/src/test-utils";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
    // Testa se o badge renderiza seu conteúdo e atributos acessíveis.
    it("renders its content with accessible attributes", () => {
        // Arrange e Act
        render(
            <StatusBadge variant="warning" aria-label="Status do frete">
                Pendente
            </StatusBadge>,
        );

        // Assert
        expect(
            screen.getByLabelText("Status do frete"),
        ).toBeInTheDocument();

        expect(screen.getByText("Pendente")).toBeInTheDocument();
    });

    // Testa se o badge renderiza usando a variante neutra padrão.
    it("renders with the default neutral variant", () => {
        // Arrange e Act
        render(<StatusBadge>Em análise</StatusBadge>);

        // Assert
        expect(screen.getByText("Em análise")).toBeInTheDocument();
    });
});