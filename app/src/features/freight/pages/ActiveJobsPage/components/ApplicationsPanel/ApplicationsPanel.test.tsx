import { fireEvent, render, screen } from "@/src/test-utils";
import { ApplicationsPanel } from "./ApplicationsPanel";

const cancelledApplication = {
    id: 30,
    freightId: 10,
    dispatcherName: "Empresa Teste",
    cargoType: "Carga geral",
    origin: "Rio Grande",
    destination: "Porto Alegre",
    value: 2500,
    registeredAt: "28/10/2026",
    status: "CANCELADO" as const,
};

describe("ApplicationsPanel", () => {
    it("allows a cancelled application to be removed from the driver's history", () => {
        // Testa se apenas uma candidatura cancelada oferece a ação de remoção.
        const onRemoveCancelled = jest.fn();

        render(
            <ApplicationsPanel
                applications={[cancelledApplication]}
                onRemoveCancelled={onRemoveCancelled}
            />,
        );

        fireEvent.click(
            screen.getByRole("button", { name: /remover do histórico/i }),
        );

        expect(onRemoveCancelled).toHaveBeenCalledWith(cancelledApplication.id);
    });

    it("does not offer removal for an active application", () => {
        render(
            <ApplicationsPanel
                applications={[{ ...cancelledApplication, status: "PENDENTE" }]}
                onRemoveCancelled={jest.fn()}
            />,
        );

        expect(
            screen.queryByRole("button", { name: /remover do histórico/i }),
        ).not.toBeInTheDocument();
    });
});
