import type { AssignedFreight } from "./AssignmentsPanel.types";

export const mockAssignments: AssignedFreight[] = [
    {
        id: 160848,
        origin: "Rio de Janeiro",
        destination: "Rio Grande",
        cargoType: "Outros",
        containerType: "40 pés",
        containerQuantity: 1,
        weight: 20000,
        value: 10000,
        deadline: "2026-02-14T00:00:00.000Z",
        status: "SELECIONADO",
        dispatcher: {
            companyName: "Despachante desconhecido",
        },
    },
];