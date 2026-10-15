import { fireEvent, render, screen } from "@/src/test-utils";
import { HeroSection } from "./HeroSection";

describe("HeroSection", () => {
    // Testa se a seção inicial exibe a ação de login e comunica o clique.
    it("calls the login callback when the login button is clicked", () => {
        // Arrange
        const onLoginClick = jest.fn();

        render(<HeroSection onLoginClick={onLoginClick} />);

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /login/i }),
        );

        // Assert
        expect(
            screen.getByText(/inicializando/i),
        ).toBeInTheDocument();

        expect(onLoginClick).toHaveBeenCalledTimes(1);
    });
});