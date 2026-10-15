import { fireEvent, render, screen } from "@/src/test-utils";
import { Button } from "./Button";

describe("Button", () => {
    // Testa se o botão renderiza o conteúdo de forma acessível.
    it("renders its children", () => {
        // Arrange
        const label = "Continue";

        // Act
        render(<Button>{label}</Button>);

        // Assert
        expect(
            screen.getByRole("button", { name: label }),
        ).toBeInTheDocument();
    });

    // Testa se o botão executa a função recebida ao ser clicado.
    it("calls the click handler when clicked", () => {
        // Arrange
        const onClick = jest.fn();

        // Act
        render(<Button onClick={onClick}>Continue</Button>);
        fireEvent.click(screen.getByRole("button", { name: "Continue" }));

        // Assert
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    // Testa se o botão fica desabilitado quando recebe a propriedade disabled.
    it("renders as disabled", () => {
        // Arrange e Act
        render(<Button disabled>Continue</Button>);

        // Assert
        expect(
            screen.getByRole("button", { name: "Continue" }),
        ).toBeDisabled();
    });
});
