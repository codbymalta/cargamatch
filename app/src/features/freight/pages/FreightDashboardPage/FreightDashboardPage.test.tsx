import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import {
    listOpenFreights,
    registerInterest,
} from "@/src/features/freight/services/freightApi";
import FreightDashboardPage from "./FreightDashboardPage";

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
    listOpenFreights: jest.fn(),
    registerInterest: jest.fn(),
}));

jest.mock("react-hot-toast", () => ({
    toast: { success: jest.fn(), error: jest.fn() },
}));

const mockListOpenFreights = listOpenFreights as jest.Mock;
const mockRegisterInterest = registerInterest as jest.Mock;

const freights = [
    {
        id: 1,
        origin: "Rio Grande",
        destination: "Porto Alegre",
        cargoType: "Carga geral",
        containerType: "40 pés",
        containerQuantity: 1,
        weight: 20_000,
        value: 2500.5,
        deadline: "2099-12-20T00:00:00.000Z",
        status: "ABERTO" as const,
        dispatcher: { id: 10, companyName: "Empresa Teste" },
    },
    {
        id: 2,
        origin: "Pelotas",
        destination: "São Paulo",
        cargoType: "Carga refrigerada",
        containerType: "Refrigerado",
        containerQuantity: 1,
        weight: 10_000,
        value: 3500,
        deadline: "2099-12-21T00:00:00.000Z",
        status: "ABERTO" as const,
        dispatcher: { id: 11, companyName: "Empresa Dois" },
    },
];

describe("FreightDashboardPage", () => {
    beforeEach(() => {
        mockListOpenFreights.mockResolvedValue(freights);
        mockRegisterInterest.mockResolvedValue({ message: "Interesse registrado" });
        (toast.success as jest.Mock).mockClear();
        (toast.error as jest.Mock).mockClear();
    });

    // Testa o carregamento e o filtro de rotas disponíveis ao motorista.
    it("loads freights and filters them by route", async () => {
        render(<FreightDashboardPage />);

        expect(await screen.findByText(/carga geral/i)).toBeInTheDocument();
        expect(screen.getByText(/carga refrigerada/i)).toBeInTheDocument();

        fireEvent.change(screen.getByLabelText(/ponto de origem/i), {
            target: { value: "pelotas" },
        });

        expect(screen.queryByText(/carga geral/i)).not.toBeInTheDocument();
        expect(screen.getByText(/carga refrigerada/i)).toBeInTheDocument();
    });

    // Testa se uma candidatura é enviada uma vez e remove a ação do card.
    it("registers interest and prevents a duplicate action in the current view", async () => {
        render(<FreightDashboardPage />);

        fireEvent.click(
            await screen.findAllByRole("button", { name: /solicitar atribuição/i }).then(
                (buttons) => buttons[0],
            ),
        );

        await waitFor(() => {
            expect(mockRegisterInterest).toHaveBeenCalledWith(1);
            expect(toast.success).toHaveBeenCalledWith("Solicitação enviada com sucesso.");
        });
        expect(screen.getAllByRole("button", { name: /solicitar atribuição/i })).toHaveLength(1);
    });

    it("shows a recoverable error state when the freight API fails", async () => {
        mockListOpenFreights.mockRejectedValue(new Error("API indisponível"));

        render(<FreightDashboardPage />);

        expect(await screen.findByText(/falha ao carregar fretes/i)).toBeInTheDocument();
        expect(screen.getByText("API indisponível")).toBeInTheDocument();
    });
});
