import type { ApplicationData } from "./ApplicationsPanel.types";

export const applicationsMock: ApplicationData[] = [
    {
        id: 1,
        freightId: 160848,
        dispatcherName: undefined,
        cargoType: "Outros",
        origin: "Rio de Janeiro",
        destination: "Rio Grande",
        value: 10000,
        registeredAt: "10/04/2026 20:58",
        status: "SELECIONADO",
    },
];
