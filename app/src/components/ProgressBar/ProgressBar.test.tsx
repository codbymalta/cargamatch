import { render, screen } from "@/src/test-utils";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
    // Testa se a barra expõe corretamente um valor de progresso válido.
    it("renders the provided progress value", () => {
        // Arrange e Act
        render(<ProgressBar value={45} />);

        // Assert
        expect(screen.getByRole("progressbar")).toHaveAttribute(
            "aria-valuenow",
            "45",
        );
    });
    // Testa se valores negativos são limitados ao mínimo permitido.
    it("limits negative values to zero", () => {
        // Arrange e Act
        render(<ProgressBar value={-20} />);

        // Assert
        expect(screen.getByRole("progressbar")).toHaveAttribute(
            "aria-valuenow",
            "0",
        );
    });
    // Testa se valores acima do máximo são limitados a cem.
    it("limits values above one hundred to one hundred", () => {
        // Arrange e Act
        render(<ProgressBar value={120} />);

        // Assert
        expect(screen.getByRole("progressbar")).toHaveAttribute(
            "aria-valuenow",
            "100",
        );
    });
});