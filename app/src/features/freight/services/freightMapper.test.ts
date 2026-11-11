import {
    toApplicationData,
    toAssignedFreight,
    toFreightCardData,
} from "./freightMapper";

const freight = {
    id: 8,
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
};

describe("freightMapper", () => {
    // Testa a adaptação de frete aberto para o card da tela do motorista.
    it("maps an open freight to card data", () => {
        expect(toFreightCardData(freight)).toEqual({
            id: 8,
            cargoType: "Carga geral",
            status: "ABERTO",
            companyName: "Empresa Teste",
            origin: "Rio Grande",
            destination: "Porto Alegre",
            value: 2500.5,
            deadline: "20/12/2099",
        });
    });

    it("maps an assignment and a selected application", () => {
        expect(
            toAssignedFreight({ ...freight, status: "SELECIONADO" }),
        ).toMatchObject({ id: 8, status: "SELECIONADO", dispatcher: { companyName: "Empresa Teste" } });

        expect(
            toApplicationData({
                id: 3,
                freightId: 8,
                status: "ACEITO",
                createdAt: "2099-12-01T00:00:00.000Z",
                freight,
            }),
        ).toMatchObject({ id: 3, freightId: 8, status: "SELECIONADO", registeredAt: "01/12/2099" });
    });
});
