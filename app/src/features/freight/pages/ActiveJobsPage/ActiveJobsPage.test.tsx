import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import {
    confirmFreight,
    listAssignedFreights,
    listMyInterests,
    removeCancelledInterest,
} from "@/src/features/freight/services/freightApi";
import ActiveJobsPage from "./ActiveJobsPage";

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
}));

jest.mock("@/src/features/auth/hooks/useRequireAuth", () => ({
    useRequireAuth: jest.fn(),
}));

jest.mock("@/src/features/auth/services/authApi", () => ({
    logoutSession: jest.fn(),
}));

jest.mock("@/src/features/freight/services/freightApi", () => ({
    confirmFreight: jest.fn(),
    completeFreight: jest.fn(),
    listAssignedFreights: jest.fn(),
    listMyInterests: jest.fn(),
    rejectFreight: jest.fn(),
    removeCancelledInterest: jest.fn(),
}));

jest.mock("react-hot-toast", () => ({
    toast: { success: jest.fn(), error: jest.fn() },
}));

const mockListAssignedFreights = listAssignedFreights as jest.Mock;
const mockListMyInterests = listMyInterests as jest.Mock;
const mockConfirmFreight = confirmFreight as jest.Mock;
const mockRemoveCancelledInterest = removeCancelledInterest as jest.Mock;

const assignedFreight = {
    id: 8,
    origin: "Rio Grande",
    destination: "Porto Alegre",
    cargoType: "Carga geral",
    containerType: "40 pés",
    containerQuantity: 1,
    weight: 20_000,
    value: 2500,
    deadline: "2099-12-20T00:00:00.000Z",
    status: "SELECIONADO" as const,
    dispatcher: { id: 10, companyName: "Empresa Teste" },
};

const cancelledInterest = {
    id: 5,
    freightId: 4,
    status: "CANCELADO" as const,
    createdAt: "2099-12-01T00:00:00.000Z",
    freight: {
        ...assignedFreight,
        id: 4,
        status: "ABERTO" as const,
        dispatcher: { id: 10, companyName: "Empresa Teste" },
    },
};

describe("ActiveJobsPage", () => {
    beforeEach(() => {
        mockListAssignedFreights.mockResolvedValue([assignedFreight]);
        mockListMyInterests.mockResolvedValue([cancelledInterest]);
        mockConfirmFreight.mockResolvedValue({ message: "Frete confirmado" });
        mockRemoveCancelledInterest.mockResolvedValue({
            message: "Candidatura removida do histórico",
        });
        (toast.success as jest.Mock).mockClear();
    });

    // Testa se o motorista confirma a atribuição exibida pela API.
    it("confirms a selected assignment", async () => {
        render(<ActiveJobsPage />);

        fireEvent.click(await screen.findByRole("tab", { name: /atribuições/i }));
        fireEvent.click(await screen.findByRole("button", { name: /aceitar trabalho/i }));

        await waitFor(() => {
            expect(mockConfirmFreight).toHaveBeenCalledWith(8);
        });
        expect(screen.getAllByText(/em andamento/i)).not.toHaveLength(0);
    });

    // Testa a remoção de candidatura cancelada sem afetar as demais telas.
    it("removes a cancelled application from the history", async () => {
        render(<ActiveJobsPage />);

        fireEvent.click(
            await screen.findByRole("button", { name: /remover do histórico/i }),
        );

        await waitFor(() => {
            expect(mockRemoveCancelledInterest).toHaveBeenCalledWith(5);
            expect(toast.success).toHaveBeenCalledWith("Candidatura removida do histórico");
        });
        expect(screen.getByText(/nenhuma candidatura ativa/i)).toBeInTheDocument();
    });
});
