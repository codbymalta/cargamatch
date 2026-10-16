import {
    fireEvent,
    render,
    screen,
    waitFor,
} from "@/src/test-utils";
import LoginPage from "./LoginPage";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

describe("LoginPage", () => {
    beforeEach(() => {
        sessionStorage.clear();
        mockReplace.mockClear();
        process.env.NEXT_PUBLIC_API_URL = "http://localhost:3333";
    });
    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
        process.env.NEXT_PUBLIC_API_URL = "http://localhost:3333";
    });

    // Testa se a página inicia no modo motorista.
    it("renders the driver login as the default role", () => {
        // Arrange e Act
        render(<LoginPage />);

        // Assert
        expect(
            screen.getByRole("heading", {
                name: /terminal do motorista/i,
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: /motorista/i,
            }),
        ).toHaveAttribute("aria-pressed", "true");
    });

    // Testa se a página atualiza o conteúdo ao selecionar despachante.
    it("switches to dispatcher login when dispatcher role is selected", () => {
        // Arrange
        render(<LoginPage />);

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /despachante/i,
            }),
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: /terminal do despachante/i,
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: /despachante/i,
            }),
        ).toHaveAttribute("aria-pressed", "true");

        expect(
            screen.getByRole("button", {
                name: /motorista/i,
            }),
        ).toHaveAttribute("aria-pressed", "false");
    });

    // Testa se o login bem-sucedido salva a sessão e redireciona o motorista.
    it("stores the session and redirects after a successful driver login", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Login realizado com sucesso.",
                token: "token-de-teste",
                role: "motorista",
            }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        jest.spyOn(window, "alert").mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(fetchMock).toHaveBeenCalledWith(
                "http://localhost:3333/auth/login",
                expect.objectContaining({
                    method: "POST",
                    body: JSON.stringify({
                        email: "motorista@teste.com",
                        password: "senha123",
                        role: "motorista",
                    }),
                }),
            );
        });

        expect(
            sessionStorage.getItem("cargamatch_token"),
        ).toBe("token-de-teste");

        expect(
            sessionStorage.getItem("cargamatch_role"),
        ).toBe("motorista");

        expect(mockReplace).toHaveBeenCalledWith("/motorista/fretes");
    });

    // Testa se a página exibe o erro da API sem criar sessão ou redirecionar.
    it("shows the API error when login fails", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Email, senha ou perfil inválidos.",
            }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        const alertMock = jest
            .spyOn(window, "alert")
            .mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha-incorreta" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith(
                "Email, senha ou perfil inválidos.",
            );
        });

        expect(
            sessionStorage.getItem("cargamatch_token"),
        ).toBeNull();

        expect(mockReplace).not.toHaveBeenCalled();
    });

    // Testa se a página informa uma falha técnica sem criar sessão.
    it("shows a technical error when the request fails", async () => {
        // Arrange
        const fetchMock = jest
            .fn()
            .mockRejectedValue(new Error("Falha de conexão."));

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        const alertMock = jest
            .spyOn(window, "alert")
            .mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith("Falha de conexão.");
        });

        expect(
            sessionStorage.getItem("cargamatch_token"),
        ).toBeNull();

        expect(mockReplace).not.toHaveBeenCalled();
    });

    // Testa se a página informa quando a URL da API não foi configurada.
    it("shows an error when the API URL is not configured", () => {
        // Arrange
        delete process.env.NEXT_PUBLIC_API_URL;

        const fetchMock = jest.fn();

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        const alertMock = jest
            .spyOn(window, "alert")
            .mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        expect(alertMock).toHaveBeenCalledWith(
            expect.stringMatching(/url da api/i),
        );

        expect(fetchMock).not.toHaveBeenCalled();
        expect(mockReplace).not.toHaveBeenCalled();
    });

    // Testa se o login do despachante redireciona para a área correta.
    it("redirects to dispatcher freights after a successful dispatcher login", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Login realizado com sucesso.",
                token: "token-despachante",
                role: "despachante",
            }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        jest.spyOn(window, "alert").mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.click(
            screen.getByRole("button", {
                name: /despachante/i,
            }),
        );

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "despachante@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(mockReplace).toHaveBeenCalledWith(
                "/despachante/fretes",
            );
        });

        expect(
            sessionStorage.getItem("cargamatch_role"),
        ).toBe("despachante");

        expect(fetchMock).toHaveBeenCalledWith(
            "http://localhost:3333/auth/login",
            expect.objectContaining({
                body: JSON.stringify({
                    email: "despachante@teste.com",
                    password: "senha123",
                    role: "despachante",
                }),
            }),
        );
    });

    // Testa a mensagem padrão quando a API retorna erro sem descrição.
    it("shows the default API error when the response has no message", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "",
            }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        const alertMock = jest
            .spyOn(window, "alert")
            .mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith(
                expect.stringMatching(/realizar o login/i),
            );
        });
    });

    // Testa a mensagem padrão para um erro inesperado sem objeto Error.
    it("shows the generic error for an unexpected failure", async () => {
        // Arrange
        const fetchMock = jest
            .fn()
            .mockRejectedValue("falha inesperada");

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        const alertMock = jest
            .spyOn(window, "alert")
            .mockImplementation(() => undefined);

        render(<LoginPage />);

        fireEvent.change(
            screen.getByLabelText("ID DO OPERADOR (EMAIL)"),
            { target: { value: "motorista@teste.com" } },
        );

        fireEvent.change(
            screen.getByLabelText(/código de acesso/i),
            { target: { value: "senha123" } },
        );

        // Act
        fireEvent.click(
            screen.getByRole("button", {
                name: /inicializar conex/i,
            }),
        );

        // Assert
        await waitFor(() => {
            expect(alertMock).toHaveBeenCalledWith(
                expect.stringMatching(/erro ao realizar o login/i),
            );
        });
    });
});