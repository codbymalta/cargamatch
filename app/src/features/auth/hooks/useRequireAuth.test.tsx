import { render, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import { getSession } from "../services/authApi";
import { ApiError } from "@/src/services/apiClient";
import { useRequireAuth } from "./useRequireAuth";

const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        replace: mockReplace,
    }),
}));

jest.mock("../services/authApi", () => ({
    getSession: jest.fn(),
}));

jest.mock("react-hot-toast", () => ({
    toast: {
        error: jest.fn(),
    },
}));

function ProtectedContent() {
    useRequireAuth("motorista");

    return <div>Conteúdo protegido</div>;
}

const mockGetSession = getSession as jest.Mock;
const mockToastError = toast.error as jest.Mock;

describe("useRequireAuth", () => {
    beforeEach(() => {
        mockReplace.mockClear();
        mockToastError.mockClear();
    });

    // Testa se apenas uma sessão inválida redireciona a pessoa para o login.
    it("redirects to login when the session is unauthorized", async () => {
        mockGetSession.mockRejectedValueOnce(new ApiError("Sessão expirada", 401));

        render(<ProtectedContent />);

        await waitFor(() => {
            expect(mockReplace).toHaveBeenCalledWith("/login");
        });
    });

    // Testa se uma falha temporária não é tratada como encerramento de sessão.
    it("keeps the user on the page when session validation is temporarily unavailable", async () => {
        mockGetSession.mockRejectedValueOnce(
            new ApiError("Muitas tentativas", 429),
        );

        render(<ProtectedContent />);

        await waitFor(() => {
            expect(mockToastError).toHaveBeenCalledWith(
                "Não foi possível validar sua sessão. Tente novamente.",
            );
        });

        expect(mockReplace).not.toHaveBeenCalled();
    });
});
