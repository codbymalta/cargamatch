import type { Meta, StoryObj } from "@storybook/nextjs";
import { StatusBadge } from "./StatusBadge";

const meta: Meta<typeof StatusBadge> = {
  title: "Components/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["success", "warning", "danger", "info", "neutral"],
      description: "Define a variação visual e semântica do badge.",
      table: {
        defaultValue: { summary: "neutral" },
      },
    },
    children: {
      control: "text",
      description: "Conteúdo textual exibido no interior do badge.",
    },
  },
  args: {
    variant: "neutral",
    children: "DESCONHECIDO",
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const Neutral: Story = {
  args: {
    variant: "neutral",
    children: "DESCONHECIDO",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    children: "DISPONÍVEL",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    children: "ABERTO",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
    children: "INDISPONÍVEL",
  },
};

export const Info: Story = {
  args: {
    variant: "info",
    children: "EM ROTA",
  },
};

export const TodasAsVariantes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
      <StatusBadge variant="neutral">DESCONHECIDO</StatusBadge>
      <StatusBadge variant="success">DISPONÍVEL</StatusBadge>
      <StatusBadge variant="warning">ABERTO</StatusBadge>
      <StatusBadge variant="danger">INDISPONÍVEL</StatusBadge>
      <StatusBadge variant="info">EM ROTA</StatusBadge>
    </div>
  ),
};