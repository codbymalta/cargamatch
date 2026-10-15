import { render, screen } from "@/src/test-utils";
import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
    // Testa se o cabeçalho renderiza selo, título e texto em destaque.
    it("renders badge, title and highlight text", () => {
        // Arrange e Act
        render(
            <SectionHeader
                badgeText="SISTEMA ONLINE"
                title="REDE DE DESPACHO"
                highlightText="CARGAMATCH"
            />,
        );

        // Assert
        expect(
            screen.getByText(/sistema online/i),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("heading", {
                name: /rede de despacho cargamatch/i,
            }),
        ).toBeInTheDocument();

        expect(screen.getByText("CARGAMATCH")).toBeInTheDocument();
    });

    // Testa se o cabeçalho renderiza apenas o título quando não há destaque.
    it("renders without highlight text", () => {
        // Arrange e Act
        render(
            <SectionHeader
                badgeText="SISTEMA ONLINE"
                title="REDE DE DESPACHO"
            />,
        );

        // Assert
        expect(
            screen.getByRole("heading", {
                name: "REDE DE DESPACHO",
            }),
        ).toBeInTheDocument();

        expect(
            screen.queryByText("CARGAMATCH"),
        ).not.toBeInTheDocument();
    });
});