import { render, screen } from "@/src/test-utils";
import { Footer } from "./Footer";

describe("Footer", () => {
    // Testa se o rodapé exibe a mensagem e o link de navegação.
    it("renders the login message and link", () => {
        // Arrange e Act
        render(
            <Footer
                message="Ainda não possui uma conta?"
                linkLabel="Cadastre-se"
                href="/register"
                variant="login"
            />,
        );

        // Assert
        expect(
            screen.getByText("Ainda não possui uma conta?"),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Cadastre-se" }),
        ).toHaveAttribute("href", "/register");
    });

    // Testa se o rodapé renderiza a navegação para login no cadastro.
    it("renders the register message and link", () => {
        // Arrange e Act
        render(
            <Footer
                message="Já possui uma conta?"
                linkLabel="Entrar"
                href="/login"
                variant="register"
            />,
        );

        // Assert
        expect(
            screen.getByText("Já possui uma conta?"),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Entrar" }),
        ).toHaveAttribute("href", "/login");
    });
});