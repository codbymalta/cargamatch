import { fireEvent, render, screen } from "@/src/test-utils";
import { RoleSelector } from "./RoleSelector";

describe("RoleSelector", () => {
    // Testa se o papel selecionado é indicado corretamente nos botões.
    it("marks the selected role as pressed", () => {
        // Arrange e Act
    render(
      <RoleSelector
        variant="login"
        value="motorista"
        onChange={jest.fn()}
      />,
    );

        // Assert
        expect(
            screen.getByRole("button", { name: /motorista/i }),
        ).toHaveAttribute("aria-pressed", "true");

        expect(
            screen.getByRole("button", { name: /despachante/i }),
        ).toHaveAttribute("aria-pressed", "false");
    });
    // Testa se a seleção de despachante é enviada ao componente pai.
    it("calls onChange with dispatcher role when selected", () => {
        // Arrange
        const onChange = jest.fn();

    render(
      <RoleSelector
        variant="login"
        value="motorista"
        onChange={onChange}
      />,
    );

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /despachante/i }),
        );

        // Assert
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith("despachante");
    });

    // Testa se a seleção de motorista é enviada ao componente pai.
    it("calls onChange with driver role when selected", () => {
        // Arrange
        const onChange = jest.fn();

    render(
      <RoleSelector
        variant="login"
        value="despachante"
        onChange={onChange}
      />,
    );

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /motorista/i }),
        );

        // Assert
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith("motorista");
    });

    // Testa se o seletor renderiza corretamente na variação de cadastro.
    it("renders the register variant", () => {
        // Arrange e Act
    render(
      <RoleSelector
        variant="register"
        value="motorista"
        onChange={jest.fn()}
      />,
    );

        // Assert
        expect(
            screen.getByRole("button", { name: /motorista/i }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /despachante/i }),
        ).toBeInTheDocument();
    });
});
