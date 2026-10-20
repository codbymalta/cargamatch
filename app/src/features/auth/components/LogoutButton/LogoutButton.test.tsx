import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { LogoutButton } from "./LogoutButton";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

describe("LogoutButton", () => {
    beforeEach(() => {
        mockReplace.mockClear();
    });

    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa se o logout encerra a sessão no servidor e redireciona para o login.
    it("ends the server session and redirects to login", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({ ok: true } as Response);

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
                {
                    method: "POST",
                    credentials: "include",
                },
            );
        });

        expect(mockReplace).toHaveBeenCalledWith("/login");
    });
});
