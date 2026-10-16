import { fireEvent, render, screen } from "@/src/test-utils";
import { FreightCard } from "./FreightCard";

const freight = {
    id: 101,
    cargoType: "Carga geral",
    status: "ABERTO" as const,
    companyName: "Empresa Teste",
    origin: "Rio Grande",
    destination: "Porto Alegre",
    value: 2500,
    deadline: "14/02/2027",
};

describe("FreightCard", () => {
    // Testa se o card exibe as informações principais de um frete.
    it("renders freight information", () => {
        // Arrange e Act
        render(<FreightCard freight={freight} />);

        // Assert
        expect(
            screen.getByRole("heading", { name: "Carga geral" }),
        ).toBeInTheDocument();

        expect(screen.getByText("Empresa Teste")).toBeInTheDocument();
        expect(screen.getByText(/Rio Grande/)).toBeInTheDocument();
        expect(screen.getByText("14/02/2027")).toBeInTheDocument();
        expect(screen.getByText(/2\.500,00/)).toBeInTheDocument();
        expect(screen.getByText("ABERTO")).toBeInTheDocument();
    });

    // Testa se a ação opcional é exibida e executada ao ser clicada.
    it("renders and executes the optional action", () => {
        // Arrange
        const onAction = jest.fn();

        render(
            <FreightCard
                freight={freight}
                actionLabel="Demonstrar interesse"
                onAction={onAction}
            />,
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: "Demonstrar interesse",
            }),
        );

        // Assert
        expect(onAction).toHaveBeenCalledTimes(1);
    });

    // Testa o nome padrão do despachante e a ausência de ação opcional.
    it("uses a fallback company name without rendering an action", () => {
        // Arrange
        const freightWithoutCompany = {
            ...freight,
            companyName: undefined,
        };

        // Act
        render(<FreightCard freight={freightWithoutCompany} />);

        // Assert
        expect(
            screen.getByText("DESPACHANTE DESCONHECIDO"),
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("button"),
        ).not.toBeInTheDocument();
    });

    // Testa se o botão não é exibido quando não há função de ação.
    it("does not render the action without a callback", () => {
        // Arrange e Act
        render(
            <FreightCard
                freight={freight}
                actionLabel="Demonstrar interesse"
            />,
        );

        // Assert
        expect(
            screen.queryByRole("button", {
                name: "Demonstrar interesse",
            }),
        ).not.toBeInTheDocument();
    });
});
