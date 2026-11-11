import { apiClient } from "@/src/services/apiClient";
import {
    completeFreight,
    confirmFreight,
    createFreight,
    listAssignedFreights,
    listDispatcherFreights,
    listFreightInterests,
    listMyInterests,
    listOpenFreights,
    registerInterest,
    rejectFreight,
    removeCancelledInterest,
    selectFreightDriver,
    updateFreight,
} from "./freightApi";

jest.mock("@/src/services/apiClient", () => ({ apiClient: jest.fn() }));

const mockApiClient = apiClient as jest.Mock;
const payload = {
    origin: "Rio Grande",
    destination: "Porto Alegre",
    cargoType: "Carga geral",
    containerType: "40 pés",
    containerQuantity: 1,
    weight: 20_000,
    value: 2500.5,
    deadline: "2099-12-20",
};

describe("freightApi", () => {
    beforeEach(() => mockApiClient.mockReset());

    // Testa os contratos HTTP usados para publicar e editar fretes.
    it("uses the expected endpoints for publishing and editing", () => {
        createFreight(payload);
        updateFreight(8, payload);

        expect(mockApiClient).toHaveBeenNthCalledWith(1, "/freights", {
            method: "POST",
            body: JSON.stringify(payload),
        });
        expect(mockApiClient).toHaveBeenNthCalledWith(2, "/freights/8", {
            method: "PATCH",
            body: JSON.stringify(payload),
        });
    });

    it("uses the expected endpoints for freight queries and interests", () => {
        listOpenFreights();
        listAssignedFreights();
        listDispatcherFreights();
        listFreightInterests(8);
        listMyInterests();
        registerInterest(8);
        removeCancelledInterest(5);

        expect(mockApiClient.mock.calls).toEqual([
            ["/freights"],
            ["/freights/assigned"],
            ["/freights/my"],
            ["/interests/freight/8"],
            ["/interests/my"],
            ["/interests", { method: "POST", body: JSON.stringify({ freightId: 8 }) }],
            ["/interests/5", { method: "DELETE" }],
        ]);
    });

    it("uses the expected endpoints for assignment transitions", () => {
        selectFreightDriver(8, 12);
        confirmFreight(8);
        rejectFreight(8);
        completeFreight(8);

        expect(mockApiClient.mock.calls).toEqual([
            ["/freights/8/select-driver", { method: "PATCH", body: JSON.stringify({ driverId: 12 }) }],
            ["/freights/8/confirm", { method: "PATCH" }],
            ["/freights/8/reject", { method: "PATCH" }],
            ["/freights/8/complete", { method: "PATCH" }],
        ]);
    });
});
