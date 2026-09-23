import type { Meta, StoryObj } from "@storybook/react";
import { FreightCard } from "./FreightCard";

const mockFreight = {
  id: 1042,
  cargoType: "CARGA SECA - SOJA EM GRÃO",
  status: "ABERTO" as const,
  companyName: "EXPRESSO TRANSCONTINENTAL LTDA",
  origin: "CUIABÁ / MT",
  destination: "PARANAGUÁ / PR",
  value: 12500,
  deadline: "28/02/2026",
};

const meta: Meta<typeof FreightCard> = {
  title: "Components/FreightCard",
  component: FreightCard,
  tags: ["autodocs"],
  argTypes: {
    actionLabel: {
      control: "text",
      description: "Texto do botão de ação.",
    },
    onAction: {
      action: "actionClicked",
      description: "Função executada ao clicar na ação.",
    },
  },
  args: {
    freight: mockFreight,
  },
};

export default meta;
type Story = StoryObj<typeof FreightCard>;

export const Default: Story = {};

export const UnknownCompany: Story = {
  args: {
    freight: {
      ...mockFreight,
      id: 2088,
      companyName: undefined,
    },
  },
};

export const WithAction: Story = {
  args: {
    actionLabel: "ACEITAR FRETE",
    onAction: () => alert("Frete aceito!"),
  },
};

export const WithoutAction: Story = {
  args: {
    actionLabel: undefined,
    onAction: undefined,
  },
};