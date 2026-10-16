import { fireEvent, render, screen } from "@/src/test-utils";
import { Input } from "./Input";

describe("Input", () => {
    // Testa se o campo renderiza com os atributos recebidos.
    it("renders the received attributes", () => {
        // Arrange
        const placeholder = "name@example.com";

        // Act
        render(
            <Input
                aria-label="Email"
                type="email"
                placeholder={placeholder}
            />,
        );

        // Assert
        const input = screen.getByRole("textbox", { name: "Email" });

        expect(input).toBeInTheDocument();
        expect(input).toHaveAttribute("type", "email");
        expect(input).toHaveAttribute("placeholder", placeholder);
    });

    // Testa se o campo comunica alterações de valor ao componente pai.
    it("calls the change handler when the value changes", () => {
        // Arrange
        const onChange = jest.fn();

        render(<Input aria-label="Email" onChange={onChange} />);

        const input = screen.getByRole("textbox", { name: "Email" });

        // Act

        fireEvent.change(input, {
            target: { value: "motorista@cargamatch.com" },
        });

        // Assert

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(input).toHaveValue("motorista@cargamatch.com");
    });

    // Testa se o campo fica desabilitado quando recebe a propriedade disabled.
    it("renders as disabled", () => {
        // Arrange e Act
        render(<Input aria-label="Email" disabled />);

        // Assert
        expect(
            screen.getByRole("textbox", { name: "Email" }),
        ).toBeDisabled();
    });
});
