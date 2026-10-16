import { render, screen } from "@/src/test-utils";
import { FormField } from "./FormField";

describe("FormField", () => {
    // Testa se o rótulo está associado corretamente ao campo filho.
    it("associates the label with its input", () => {
        // Arrange e Act
        render(
            <FormField label="Email" htmlFor="email">
                <input id="email" type="email" />
            </FormField>,
        );

        // Assert
        expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
    });
});