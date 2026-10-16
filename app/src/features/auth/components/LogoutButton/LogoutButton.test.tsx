import { fireEvent, render, screen } from "@/src/test-utils";
import { LogoutButton } from "./LogoutButton";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

describe("LogoutButton", () => {
    beforeEach(() => {
        sessionStorage.clear();
        mockReplace.mockClear();
    });

    // Testa se o logout remove os dados de sessão e redireciona para o login.
    it("clears the session and redirects to login", () => {
        // Arrange
        sessionStorage.setItem("cargamatch_token", "token-de-teste");
        sessionStorage.setItem("cargamatch_role", "motorista");

        render(<LogoutButton />);

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /encerrar sess/i }),
        );

        // Assert
        expect(
            sessionStorage.getItem("cargamatch_token"),
        ).toBeNull();

        expect(
            sessionStorage.getItem("cargamatch_role"),
        ).toBeNull();

        expect(mockReplace).toHaveBeenCalledWith("/login");
    });
});