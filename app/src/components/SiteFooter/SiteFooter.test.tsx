import { render, screen } from "@/src/test-utils";
import { SiteFooter } from "./SiteFooter";

describe("SiteFooter", () => {
    // Testa se o rodapé global exibe a identificação do produto.
    it("renders the product identification", () => {
        // Arrange e Act
        render(<SiteFooter />);

        // Assert
        expect(screen.getByText("CARGAMATCH")).toBeInTheDocument();

        expect(
            screen.getByText(/todos os direitos reservados/i),
        ).toBeInTheDocument();
    });
});