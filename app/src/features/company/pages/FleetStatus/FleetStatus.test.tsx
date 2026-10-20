import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import {
    listDispatcherFreights,
    listFreightInterests,
    selectFreightDriver,
} from "@/src/features/freight/services/freightApi";
import FleetStatus from "./FleetStatus";

const mockPush = jest.fn();
const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({
        push: mockPush,
        replace: mockReplace,
    }),
}));

jest.mock("@/src/features/auth/hooks/useRequireAuth", () => ({
    useRequireAuth: jest.fn(),
}));

jest.mock("@/src/features/freight/services/freightApi", () => ({
    listDispatcherFreights: jest.fn(),
    listFreightInterests: jest.fn(),
    selectFreightDriver: jest.fn(),
}));

jest.mock("react-hot-toast", () => ({
    toast: {
        success: jest.fn(),
        error: jest.fn(),
    },
}));

const mockListDispatcherFreights = listDispatcherFreights as jest.Mock;
const mockListFreightInterests = listFreightInterests as jest.Mock;
const mockSelectFreightDriver = selectFreightDriver as jest.Mock;
const mockToastSuccess = toast.success as jest.Mock;

const freight = {
    id: 8,
    origin: "Rio Grande",
    destination: "Porto Alegre",
    cargoType: "Carga geral",
    containerType: "40 pés",
    containerQuantity: 1,
    weight: 20000,
    value: 2500,
    deadline: "2026-12-20T00:00:00.000Z",
    status: "ABERTO" as const,
    driver: null,
};

describe("FleetStatus", () => {
    beforeEach(() => {
        mockPush.mockClear();
        mockReplace.mockClear();
        mockToastSuccess.mockClear();
        mockListDispatcherFreights.mockResolvedValue([freight]);
        mockListFreightInterests.mockResolvedValue({
            freight,
            interests: [
                {
                    id: 4,
                    freightId: 8,
                    driverId: 12,
                    status: "PENDENTE",
                    driver: {
                        id: 12,
                        name: "Motorista Teste",
                        city: "Rio Grande",
                        truckType: "Truck",
                        capacity: 30000,
                    },
                },
            ],
        });
        mockSelectFreightDriver.mockResolvedValue({
            message: "Motorista selecionado com sucesso",
        });
    });

    // Testa se a tela lista o frete do despachante e seu candidato pendente.
    it("renders dispatches and candidates from the API", async () => {
        render(<FleetStatus />);

        expect(
            await screen.findByText(/carga geral/i),
        ).toBeInTheDocument();
        expect(screen.getByText(/motorista teste/i)).toBeInTheDocument();
        expect(screen.getByText(/2\.500,00/)).toBeInTheDocument();
        expect(
            screen.getByRole("button", { name: /atribuir motorista/i }),
        ).toBeInTheDocument();
    });

    // Testa se a seleção usa o frete e o motorista exibidos na tela.
    it("assigns a pending candidate and shows a success toast", async () => {
        render(<FleetStatus />);

        fireEvent.click(
            await screen.findByRole("button", {
                name: /atribuir motorista/i,
            }),
        );

        await waitFor(() => {
            expect(mockSelectFreightDriver).toHaveBeenCalledWith(8, 12);
        });

        expect(mockToastSuccess).toHaveBeenCalledWith(
            "Motorista selecionado com sucesso",
        );
    });

    // Testa o estado vazio quando o despachante ainda não publicou fretes.
    it("renders an empty state when there are no dispatches", async () => {
        mockListDispatcherFreights.mockResolvedValueOnce([]);

        render(<FleetStatus />);

        expect(
            await screen.findByText("NENHUM FRETE DESPACHADO"),
        ).toBeInTheDocument();
    });

    // Testa se o logout remove a sessão antes de redirecionar ao login.
    it("clears the session and redirects on logout", async () => {
        sessionStorage.setItem("cargamatch_token", "token-de-teste");
        sessionStorage.setItem("cargamatch_role", "despachante");

        render(<FleetStatus />);

        await screen.findByText(/carga geral/i);
        fireEvent.click(screen.getByRole("button", { name: /sair do sistema/i }));

        expect(sessionStorage.getItem("cargamatch_token")).toBeNull();
        expect(sessionStorage.getItem("cargamatch_role")).toBeNull();
        expect(mockReplace).toHaveBeenCalledWith("/login");
    });
});
