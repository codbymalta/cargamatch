import { render, screen } from "@/src/test-utils";
import { LoadingState } from "./LoadingState";

describe("LoadingState", () => {
    // Testa se o estado de carregamento informa seu status de forma acessível.
    it("renders the default loading message with status role", () => {
        // Arrange e Act
        render(<LoadingState />);;

        // Assert
        expect(screen.getByRole("status")).toBeInTheDocument();

        expect(
            screen.getByText("CARREGANDO DADOS..."),
        ).toBeInTheDocument();
    });
    // Testa se o estado de carregamento exibe uma mensagem personalizada.
    it("renders a custom loading message", () => {
        // Arrange
        const message = "Carregando fretes...";

        // Act
        render(<LoadingState message={message} />);

        // Assert
        expect(screen.getByText(message)).toBeInTheDocument();
    });
});