import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import { LogoutButton } from "./LogoutButton";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

jest.mock("react-hot-toast", () => ({
    toast: { error: jest.fn() },
}));

describe("LogoutButton", () => {
    beforeEach(() => {
        mockReplace.mockClear();
        (toast.error as jest.Mock).mockClear();
    });

    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa se o logout encerra a sessão no servidor e redireciona para o login.
    it("ends the server session and redirects to login", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => null,
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        render(<LogoutButton />);

        // Act
        fireEvent.click(
            screen.getByRole("button", { name: /encerrar sess/i }),
        );

        // Assert
        await waitFor(() => {
            expect(fetchMock).toHaveBeenCalledWith(
                "http://localhost:3333/auth/logout",
                expect.objectContaining({
                    method: "POST",
                    credentials: "include",
                }),
            );
            expect(mockReplace).toHaveBeenCalledWith("/login");
        });
    });

    // Testa se uma falha no servidor mantém o usuário na tela e informa o problema.
    it("keeps the user on the page when logout fails", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: false,
            status: 500,
            json: async () => ({ message: "Erro interno do servidor." }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        render(<LogoutButton />);

        // Act
        fireEvent.click(screen.getByRole("button", { name: /encerrar sess/i }));

        // Assert
        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith(
                "Não foi possível encerrar a sessão. Tente novamente.",
            );
        });
        expect(mockReplace).not.toHaveBeenCalled();
    });
});
