import type { Meta, StoryObj } from "@storybook/nextjs";
import { EmptyState } from "./EmptyState";
import { Button } from "../Button/Button";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título principal do estado vazio.",
    },
    description: {
      control: "text",
      description: "Descrição detalhada explicativa.",
    },
    icon: {
      control: false,
      description: "Ícone ou elemento visual centralizado.",
    },
    action: {
      control: false,
      description: "Componente de ação (ex: Button).",
    },
  },
  args: {
    title: "NENHUM DADO ENCONTRADO",
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const TitleOnly: Story = {
  args: {
    title: "NENHUM FRETE DISPONÍVEL",
  },
};

export const WithDescription: Story = {
  args: {
    title: "NENHUM FRETE DISPONÍVEL",
    description: "Não encontramos fretes cadastrados para a rota selecionada no momento. Tente novamente mais tarde.",
  },
};

export const WithIcon: Story = {
  args: {
    title: "SEM CONEXÃO COM O SERVIDOR",
    description: "Verifique sua conexão de rede ou o estado da API de logística.",
    icon: "📦",
  },
};

export const WithAction: Story = {
  args: {
    title: "SISTEMA VAZIO",
    action: <Button type="button">CADASTRAR NOVO FRETE</Button>,
  },
};

export const Complete: Story = {
  args: {
    title: "NENHUM RESULTADO ENCONTRADO",
    description: "Sua busca não retornou nenhum frete compatível com os filtros aplicados.",
    icon: "🚚",
    action: <Button type="button">LIMPAR FILTROS</Button>,
  },
};