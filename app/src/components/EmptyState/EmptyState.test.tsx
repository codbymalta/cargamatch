import { render, screen } from "@/src/test-utils";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
    // Testa se o estado vazio exibe os conteúdos opcionais recebidos.
    it("renders title, description, icon and action", () => {
        // Arrange e Act
    render(
      <EmptyState
        title="Nenhum frete encontrado"
        description="Tente novamente mais tarde."
        icon={<span>!</span>}
        action={<button type="button">Atualizar</button>}
      />,
    );

        // Assert
        expect(
            screen.getByText("Nenhum frete encontrado"),
        ).toBeInTheDocument();

        expect(
            screen.getByText("Tente novamente mais tarde."),
        ).toBeInTheDocument();

        expect(screen.getByText("!")).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Atualizar" }),
        ).toBeInTheDocument();
    });

    // Testa se o estado vazio funciona apenas com o título obrigatório.
    it("renders only the title when optional content is not provided", () => {
        // Arrange e Act
    render(<EmptyState title="Nenhum resultado" />);

        // Assert
        expect(screen.getByText("Nenhum resultado")).toBeInTheDocument();

        expect(
            screen.queryByRole("button"),
        ).not.toBeInTheDocument();
    });
});
