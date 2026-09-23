import type { Meta, StoryObj } from "@storybook/nextjs";
import { LoadingState } from "./LoadingState";
import { theme } from "@/src/integrations/theme.integration";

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
        PROCESSANDO OPERAÇÃO <strong style={{ color: theme.colors.status.online }}>[AGUARDE]</strong>
      </span>
    ),
  },
};