import type { Meta, StoryObj } from "@storybook/react";
import { LoadingState } from "./LoadingState";

const meta: Meta<typeof LoadingState> = {
  title: "Components/LoadingState",
  component: LoadingState,
  tags: ["autodocs"],
  argTypes: {
    message: {
      control: "text",
      description: "Mensagem ou elemento exibido junto ao spinner.",
      table: {
        defaultValue: { summary: "CARREGANDO DADOS..." },
      },
    },
  },
  args: {
    message: "CARREGANDO DADOS...",
  },
};

export default meta;
type Story = StoryObj<typeof LoadingState>;

export const Default: Story = {};

export const CustomMessage: Story = {
  args: {
    message: "BUSCANDO FRETES DISPONÍVEIS...",
  },
};

export const ReactNodeMessage: Story = {
  args: {
    message: (
      <span>
        PROCESSANDO OPERAÇÃO <strong style={{ color: "#00c853" }}>[AGUARDE]</strong>
      </span>
    ),
  },
};