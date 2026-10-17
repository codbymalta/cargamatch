import { fireEvent, render, screen } from "@/src/test-utils";
import { Select } from "./Select";

describe("Select", () => {
    // Testa se o seletor renderiza as opções e o valor inicial.
    it("renders options with the selected initial value", () => {
        // Arrange e Act
        render(
            <Select
                aria-label="Tipo de caminhão"
                defaultValue="truck"
            >
                <option value="truck">Truck</option>
                <option value="carreta">Carreta</option>
            </Select>,
        );

        // Assert
        expect(
            screen.getByRole("combobox", {
                name: "Tipo de caminhão",
            }),
        ).toHaveValue("truck");

        expect(
            screen.getByRole("option", { name: "Truck" }),
        ).toHaveProperty("selected", true);
    });

    // Testa se a alteração de opção é comunicada ao componente pai.
    it("calls the change handler when an option is selected", () => {
        // Arrange
        const onChange = jest.fn();

        render(
            <Select
                aria-label="Tipo de caminhão"
                defaultValue="truck"
                onChange={onChange}
            >
                <option value="truck">Truck</option>
                <option value="carreta">Carreta</option>
            </Select>,
        );

        const select = screen.getByRole("combobox", {
            name: "Tipo de caminhão",
        });

        // Act
        fireEvent.change(select, {
            target: { value: "carreta" },
        });

        // Assert
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(select).toHaveValue("carreta");
    });

    // Testa se o seletor fica desabilitado quando recebe a propriedade disabled.
    it("renders as disabled", () => {
        // Arrange e Act
        render(
            <Select aria-label="Tipo de caminhão" disabled>
                <option value="truck">Truck</option>
            </Select>,
        );

        // Assert
        expect(
            screen.getByRole("combobox", {
                name: "Tipo de caminhão",
            }),
        ).toBeDisabled();
    });
});