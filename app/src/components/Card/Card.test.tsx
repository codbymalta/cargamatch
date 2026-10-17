import { render, screen } from "@/src/test-utils";
import { Card } from "./Card";

describe("Card", () => {
    // Testa se o card renderiza seu conteúdo e repassa atributos HTML.
    it("renders children with received attributes", () => {
        // Arrange e Act
        render(
            <Card aria-label="Resumo do frete">
                <span>Rio Grande para Porto Alegre</span>
            </Card>,
        );

        // Assert
        expect(
            screen.getByLabelText("Resumo do frete"),
        ).toBeInTheDocument();

        expect(
            screen.getByText("Rio Grande para Porto Alegre"),
        ).toBeInTheDocument();
    });
});