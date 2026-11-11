import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import {
    createFreight,
    listDispatcherFreights,
    updateFreight,
} from "@/src/features/freight/services/freightApi";
import DispatchTerminal from "./DispatchTerminal";

const mockPush = jest.fn();
const mockReplace = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush, replace: mockReplace }),
}));

jest.mock("@/src/features/auth/hooks/useRequireAuth", () => ({
    useRequireAuth: jest.fn(),
}));

jest.mock("@/src/features/auth/services/authApi", () => ({
    logoutSession: jest.fn(),
}));

jest.mock("@/src/features/freight/services/freightApi", () => ({
    createFreight: jest.fn(),
    listDispatcherFreights: jest.fn(),
    updateFreight: jest.fn(),
}));

const mockCreateFreight = createFreight as jest.Mock;
const mockListDispatcherFreights = listDispatcherFreights as jest.Mock;
const mockUpdateFreight = updateFreight as jest.Mock;

function fillDispatchForm() {
    fireEvent.change(screen.getByLabelText(/ponto de origem/i), {
        target: { value: "Rio Grande" },
    });
    fireEvent.change(screen.getByLabelText(/ponto de destino/i), {
        target: { value: "Porto Alegre" },
    });
    fireEvent.change(screen.getByLabelText(/tipo de carga/i), {
        target: { value: "Carga geral" },
    });
    fireEvent.change(screen.getByLabelText(/tipo de contêiner/i), {
        target: { value: "40 pés" },
    });
    fireEvent.change(screen.getByLabelText(/quantidade de contêineres/i), {
        target: { value: "1" },
    });
    fireEvent.change(screen.getByLabelText(/peso total/i), {
        target: { value: "20000" },
    });
    fireEvent.change(screen.getByLabelText(/remuneração/i), {
        target: { value: "2500,50" },
    });
    fireEvent.change(screen.getByLabelText(/prazo de entrega/i), {
        target: { value: "2099-12-20" },
    });
}

describe("DispatchTerminal", () => {
    beforeEach(() => {
        mockPush.mockClear();
        mockReplace.mockClear();
        mockCreateFreight.mockResolvedValue({ message: "Frete cadastrado com sucesso" });
        mockListDispatcherFreights.mockResolvedValue([]);
        mockUpdateFreight.mockResolvedValue({ message: "Frete atualizado com sucesso" });
        window.history.replaceState(null, "", "/despachante/fretes");
    });

    // Testa o envio de um frete novo, incluindo a conversão da moeda para número.
    it("publishes a freight with normalized form values", async () => {
        render(<DispatchTerminal />);

        expect(useRequireAuth).toHaveBeenCalledWith("despachante");
        fillDispatchForm();
        fireEvent.click(screen.getByRole("button", { name: /publicar frete/i }));

        await waitFor(() => {
            expect(mockCreateFreight).toHaveBeenCalledWith({
                origin: "Rio Grande",
                destination: "Porto Alegre",
                cargoType: "Carga geral",
                containerType: "40 pés",
                containerQuantity: 1,
                weight: 20000,
                value: 2500.5,
                deadline: "2099-12-20",
            });
        });
        expect(await screen.findByRole("status")).toHaveTextContent(
            "Frete cadastrado com sucesso",
        );
    });

    // Testa o carregamento do frete aberto e a atualização do mesmo registro.
    it("loads an open freight from the edit query and updates it", async () => {
        window.history.replaceState(null, "", "/despachante/fretes?editar=8");
        mockListDispatcherFreights.mockResolvedValue([
            {
                id: 8,
                origin: "Rio Grande",
                destination: "Porto Alegre",
                cargoType: "Carga geral",
                containerType: "40 pés",
                containerQuantity: 1,
                weight: 20000,
                value: 2500,
                deadline: "2099-12-20T00:00:00.000Z",
                status: "ABERTO",
                driver: null,
            },
        ]);

        render(<DispatchTerminal />);

        expect(await screen.findByRole("heading", { name: /editar frete/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/remuneração/i)).toHaveValue("R$ 2.500");

        fireEvent.change(screen.getByLabelText(/remuneração/i), {
            target: { value: "R$ 3000,50" },
        });
        fireEvent.click(screen.getByRole("button", { name: /salvar alterações/i }));

        await waitFor(() => {
            expect(mockUpdateFreight).toHaveBeenCalledWith(
                8,
                expect.objectContaining({ value: 3000.5, origin: "Rio Grande" }),
            );
        });
    });
});
