import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { toast } from "react-hot-toast";
import {
    listDispatcherFreights,
    listFreightInterests,
    selectFreightDriver,
} from "@/src/features/freight/services/freightApi";
import { logoutSession } from "@/src/features/auth/services/authApi";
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

jest.mock("@/src/features/auth/services/authApi", () => ({
    logoutSession: jest.fn(),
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
const mockLogoutSession = logoutSession as jest.Mock;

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
        mockLogoutSession.mockResolvedValue(undefined);
    });

    // Testa se a tela lista o frete do despachante e seu candidato pendente.
    it("renders dispatches and candidates from the API", async () => {
        render(<FleetStatus />);

        expect(
            await screen.findByText(/carga geral/i),
        ).toBeInTheDocument();
        expect(screen.getByText(/motorista teste/i)).toBeInTheDocument();
        expect(screen.getByText(/caminhão: truck/i)).toBeInTheDocument();
        expect(screen.getByText(/capacidade: 30\.000 kg/i)).toBeInTheDocument();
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

        fireEvent.click(
            await screen.findByRole("button", { name: /confirmar motorista/i }),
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
            await screen.findByText("NENHUM FRETE ATIVO"),
        ).toBeInTheDocument();
    });

    // Testa se o logout encerra a sessão no servidor antes de redirecionar ao login.
    it("reloads fleet data when the dispatcher requests an update", async () => {
        render(<FleetStatus />);

        await screen.findByText(/carga geral/i);
        mockListDispatcherFreights.mockClear();

        fireEvent.click(screen.getByRole("button", { name: /^atualizar$/i }));

        await waitFor(() => {
            expect(mockListDispatcherFreights).toHaveBeenCalledTimes(1);
        });
    });

    it("orders active freights by highest remuneration", async () => {
        const higherValueFreight = {
            ...freight,
            id: 9,
            cargoType: "Carga urgente",
            value: 5000,
        };
        mockListDispatcherFreights.mockResolvedValueOnce([
            freight,
            higherValueFreight,
        ]);
        mockListFreightInterests.mockResolvedValue({ freight, interests: [] });

        render(<FleetStatus />);

        await screen.findByText(/carga urgente/i);
        fireEvent.change(screen.getByLabelText(/ordenar por/i), {
            target: { value: "value" },
        });

        const cargoTitles = screen.getAllByRole("heading", { level: 2 });
        expect(cargoTitles[0]).toHaveTextContent("Carga urgente");
    });

    it("ends the server session and redirects on logout", async () => {
        render(<FleetStatus />);

        await screen.findByText(/carga geral/i);
        fireEvent.click(screen.getByRole("button", { name: /sair do sistema/i }));

        await waitFor(() => {
            expect(mockLogoutSession).toHaveBeenCalled();
            expect(mockReplace).toHaveBeenCalledWith("/login");
        });
    });
});
