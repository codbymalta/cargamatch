import {
    fireEvent,
    render,
    screen,
    waitFor,
} from "@/src/test-utils";
import { toast } from "react-hot-toast";
import RegisterPage from "./RegisterPage";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

jest.mock("react-hot-toast", () => ({
    toast: {
        success: jest.fn(),
        error: jest.fn(),
    },
}));

describe("RegisterPage", () => {
    beforeEach(() => {
        mockReplace.mockClear();
        (toast.success as jest.Mock).mockClear();
        process.env.NEXT_PUBLIC_API_URL = "http://localhost:3333";
    });

    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa se um cadastro bem-sucedido retorna o usuário para o login.
    it("redirects to login after a successful dispatcher registration", async () => {
        // Arrange
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                dispatcher: { companyName: "Empresa Teste" },
            }),
        } as Response);

        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        render(<RegisterPage />);

        fireEvent.click(screen.getByRole("button", { name: /despachante/i }));
        fireEvent.change(screen.getByLabelText(/nome da empresa/i), {
            target: { value: "Empresa Teste" },
        });
        fireEvent.change(screen.getByLabelText(/cnpj/i), {
            target: { value: "12345678000190" },
        });
        fireEvent.change(screen.getByLabelText(/^e-mail$/i), {
            target: { value: "empresa@teste.com" },
        });
        fireEvent.change(screen.getByLabelText(/telefone/i), {
            target: { value: "51999999999" },
        });
        fireEvent.change(screen.getByLabelText(/^senha$/i), {
            target: { value: "senha123" },
        });
        fireEvent.change(screen.getByLabelText(/confirme a senha/i), {
            target: { value: "senha123" },
        });

        // Act
        fireEvent.click(screen.getByRole("button", { name: /enviar registro/i }));

        // Assert
        expect(screen.getByLabelText(/cnpj/i)).toHaveValue("12.345.678/0001-90");
        expect(screen.getByLabelText(/telefone/i)).toHaveValue("(51) 99999-9999");

        await waitFor(() => {
            expect(fetchMock).toHaveBeenCalledWith(
                "http://localhost:3333/dispatchers",
                expect.objectContaining({
                    method: "POST",
                    body: JSON.stringify({
                        companyName: "Empresa Teste",
                        cnpj: "12345678000190",
                        email: "empresa@teste.com",
                        phone: "51999999999",
                        password: "senha123",
                    }),
                }),
            );
        });

        expect(mockReplace).toHaveBeenCalledWith("/login");
        expect(toast.success).toHaveBeenCalledWith(
            "Cadastrado com sucesso: Empresa Teste",
        );
    });

    // Testa se os campos do motorista exibem somente o formato permitido.
    it("formats driver identification fields", () => {
        // Arrange
        render(<RegisterPage />);

        // Act
        fireEvent.change(screen.getByLabelText(/cnh/i), {
            target: { value: "123.456.789-01" },
        });
        fireEvent.change(screen.getByLabelText(/renavam/i), {
            target: { value: "123.456.789-01" },
        });
        fireEvent.change(screen.getByLabelText(/placa/i), {
            target: { value: "abc1d23" },
        });

        // Assert
        expect(screen.getByLabelText(/cnh/i)).toHaveValue("12345678901");
        expect(screen.getByLabelText(/renavam/i)).toHaveValue("12345678901");
        expect(screen.getByLabelText(/placa/i)).toHaveValue("ABC-1D23");
        expect(
            screen.getByRole("option", { name: /até 60 toneladas/i }),
        ).toHaveValue("60000");
    });

    // Testa se o cadastro usa rótulos claros e evita preencher senhas salvas.
    it("uses registration autocomplete attributes for both roles", () => {
        render(<RegisterPage />);

        expect(screen.getByLabelText("E-mail")).toHaveAttribute(
            "autocomplete",
            "email",
        );
        expect(screen.getByLabelText("E-mail")).toHaveAttribute(
            "name",
            "driverEmail",
        );
        expect(screen.getByLabelText("Senha")).toHaveAttribute(
            "autocomplete",
            "new-password",
        );
        expect(screen.getByLabelText("Confirme a senha")).toHaveAttribute(
            "autocomplete",
            "new-password",
        );

        fireEvent.click(screen.getByRole("button", { name: /despachante/i }));

        expect(screen.getByLabelText("E-mail")).toHaveAttribute(
            "name",
            "dispatcherEmail",
        );
        expect(screen.getByLabelText("Senha")).toHaveAttribute(
            "autocomplete",
            "new-password",
        );
        expect(screen.getByLabelText("Confirme a senha")).toHaveAttribute(
            "autocomplete",
            "new-password",
        );
    });
});
