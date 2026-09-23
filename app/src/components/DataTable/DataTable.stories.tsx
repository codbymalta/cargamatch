import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import type { DataTableColumn } from "./DataTable.types";

interface SampleRow {
  id: number;
  code: string;
  driver: string;
  route: string;
  status: "ABERTO" | "EM ROTA" | "ENTREGUE";
  value: string;
}

const sampleData: SampleRow[] = [
  { id: 1, code: "FR-001", driver: "Carlos Silva", route: "SP → RJ", status: "EM ROTA", value: "R$ 4.500" },
  { id: 2, code: "FR-002", driver: "João Pereira", route: "MG → ES", status: "ABERTO", value: "R$ 3.200" },
  { id: 3, code: "FR-003", driver: "Maria Souza", route: "PR → SC", status: "ENTREGUE", value: "R$ 5.100" },
];

const basicColumns: DataTableColumn<SampleRow>[] = [
  { id: "code", header: "CÓDIGO", render: (item) => item.code },
  { id: "driver", header: "MOTORISTA", render: (item) => item.driver },
  { id: "route", header: "ROTA", render: (item) => item.route },
  { id: "value", header: "VALOR", render: (item) => item.value },
];

const badgeColumns: DataTableColumn<SampleRow>[] = [
  ...basicColumns,
  {
    id: "status",
    header: "STATUS",
    render: (item) => {
      const variantMap = {
        ABERTO: "warning" as const,
        "EM ROTA": "info" as const,
        ENTREGUE: "success" as const,
      };
      return <StatusBadge variant={variantMap[item.status]}>{item.status}</StatusBadge>;
    },
  },
];

const meta: Meta<typeof DataTable<SampleRow>> = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DataTable<SampleRow>>;

export const Default: Story = {
  render: () => (
    <DataTable
      columns={basicColumns}
      data={sampleData}
      getRowKey={(item) => item.id}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <DataTable
      columns={basicColumns}
      data={[]}
      getRowKey={(item) => item.id}
    />
  ),
};

export const WithStatusBadges: Story = {
  render: () => (
    <DataTable
      columns={badgeColumns}
      data={sampleData}
      getRowKey={(item) => item.id}
    />
  ),
};

export const WideContent: Story = {
  render: () => {
    const wideColumns: DataTableColumn<SampleRow>[] = [
      ...badgeColumns,
      {
        id: "detalhes",
        header: "OBSERVAÇÕES OPERACIONAIS COMPLETA DE TRANSPORTE E LOGÍSTICA DE CARGA HEAVY DUTY",
        render: () => "Carga com monitoramento de temperatura em tempo real via telemetria avançada e escolta armada.",
      },
    ];

    return (
      <div style={{ maxWidth: "500px", border: "1px solid #1e3a5f" }}>
        <DataTable
          columns={wideColumns}
          data={sampleData}
          getRowKey={(item) => item.id}
        />
      </div>
    );
  },
};