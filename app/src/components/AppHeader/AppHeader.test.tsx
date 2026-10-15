import { fireEvent, render, screen } from "@/src/test-utils";
import { AppHeader } from "./AppHeader";

describe("AppHeader", () => {
    // Testa se o cabeçalho renderiza a navegação e executa suas ações.
    it("renders navigation and calls its callbacks", () => {
        // Arrange
        const onFreightsClick = jest.fn();
        const onCreateFreightClick = jest.fn();
        const onLogout = jest.fn();

        render(
            <AppHeader
                brandIcon="local_shipping"
                navigation={[
                    {
                        id: "freights",
                        label: "FRETES",
                        onClick: onFreightsClick,
                    },
                ]}
                primaryAction={{
                    label: "CRIAR FRETE",
                    onClick: onCreateFreightClick,
                }}
                account={{
                    label: "FUNÇÃO ATIVA",
                    value: "MOTORISTA",
                }}
                onLogout={onLogout}
            />,
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: "FRETES" }),
        );

        fireEvent.click(
            screen.getByRole("button", { name: "CRIAR FRETE" }),
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Sair do sistema" }),
        );

        // Assert
        expect(screen.getByText("CARGAMATCH")).toBeInTheDocument();
        expect(onFreightsClick).toHaveBeenCalledTimes(1);
        expect(onCreateFreightClick).toHaveBeenCalledTimes(1);
        expect(onLogout).toHaveBeenCalledTimes(1);
    });
});
