import { render, screen } from "@/src/test-utils";
import type { DataTableColumn } from "./DataTable.types";
import { DataTable } from "./DataTable";

interface FreightRow {
    id: number;
    origin: string;
    destination: string;
}

const columns: DataTableColumn<FreightRow>[] = [
    {
        id: "origin",
        header: "Origem",
        render: (freight) => freight.origin,
    },
    {
        id: "destination",
        header: "Destino",
        render: (freight) => freight.destination,
    },
];

const data: FreightRow[] = [
    {
        id: 1,
        origin: "Rio Grande",
        destination: "Porto Alegre",
    },
    {
        id: 2,
        origin: "Pelotas",
        destination: "São Paulo",
    },
];

describe("DataTable", () => {
    // Testa se a tabela renderiza colunas e linhas recebidas.
    it("renders columns and data rows", () => {
        // Arrange e Act
        render(
            <DataTable
                columns={columns}
                data={data}
                getRowKey={(freight) => freight.id}
            />,
        );

        // Assert
        expect(
            screen.getByRole("columnheader", { name: "Origem" }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("columnheader", { name: "Destino" }),
        ).toBeInTheDocument();

        expect(screen.getByText("Rio Grande")).toBeInTheDocument();
        expect(screen.getByText("São Paulo")).toBeInTheDocument();

        // Uma linha de cabeçalho e duas linhas de dados.
        expect(screen.getAllByRole("row")).toHaveLength(3);
    });

    // Testa se a tabela mantém os cabeçalhos quando não há linhas de dados.
    it("renders only headers when data is empty", () => {
        // Arrange e Act
        render(
            <DataTable
                columns={columns}
                data={[]}
                getRowKey={(freight) => freight.id}
            />,
        );

        // Assert
        expect(
            screen.getByRole("columnheader", { name: "Origem" }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("columnheader", { name: "Destino" }),
        ).toBeInTheDocument();

        // Apenas a linha do cabeçalho deve existir.
        expect(screen.getAllByRole("row")).toHaveLength(1);
    });
});