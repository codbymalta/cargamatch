import type { Meta, StoryObj } from "@storybook/nextjs";
import { theme } from "@/src/integrations/theme.integration";

const meta = {
    title: "Design System",
    parameters: {
        layout: "padded",
    },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const colorTokens = Object.entries(theme.colors).flatMap(
    ([category, tokens]) => 
        Object.entries(tokens).map(([name, value]) => ( {
            name: `colors.${category}.${name}`,
            value,
    })),
);

export const Cores: Story = {
    render: () => (
        <section>
            <h1>Cores</h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: theme.spacing.l,
                }}
            >
                {colorTokens.map((token) => (
                    <div key={token.name}>
                        <div
                            style={{
                                width: "100%",
                                height: "80px",
                                backgroundColor: token.value,
                                border: `1px solid ${theme.colors.border.subtle}`,
                            }}
                        />

                        <p>{token.name}</p>
                        <code>{token.value}</code>
                    </div>

                ))}
            </div>
        </section>
    ),
};

export const Tipografia: Story = {
    render: () => (
        <section>
            <h1>Tipografia</h1>

            <h2>Famílias</h2>

            {Object.entries(theme.typography.fontFamily).map(([name, value]) => (
                <div key={name} style={{ marginBottom: theme.spacing.l}}>
                    <code>{`typography.fontFamily.${name}`}</code>
                    <p style={{ fontFamily: value, fontSize: "20px"}}>
                        CargaMatch — Transporte e logística
                    </p>
                    <small>{value}</small>
                </div>
            ))}

            <h2>Tamanhos</h2>

            {Object.entries(theme.typography.fontSize).map(([name, value]) => (
                <div key={name} style={{ marginBottom: theme.spacing.l }}>
                    <code>{`typography.fontSize.${name}`}</code>
                    <p
                        style={{
                            fontSize: value,
                            fontFamily: theme.typography.fontFamily.primary,
                        }}
                    >
                        Texto com tamanho {value}
                    </p>
                </div>
            ))}

            <h2>Pesos</h2>

            {Object.entries(theme.typography.fontWeight).map(([name, value]) => (
                <div key={name} style={{ marginBottom: theme.spacing.l }}>
                    <code>{`typography.fontWeight.${name}`}</code>
                    <p style={{ fontSize: "20px", fontWeight: value}}>
                        Texto com peso {value}
                    </p>
                </div>
            ))}

            <h2>Espaçamento entre letras</h2>

            {Object.entries(theme.typography.letterSpacing).map(([name, value]) => (
                <div key={name} style={{ marginBottom: theme.spacing.l }}>
                    <code>{`typography.letterSpacing.${name}`}</code>
                    <p style={{ fontSize: "20px", letterSpacing: value }}>
                        CARGAMATCH — {value}
                    </p>
                </div>
            ))}

            <h2>Altura da linha</h2>

            {Object.entries(theme.typography.lineHeight).map(([name, value]) => (
                <div key={name} style={{ marginBottom: theme.spacing.l }}>
                    <code>{`typography.lineHeight.${name}`}</code>
                    <p
                        style={{
                            maxWidth: "420px",
                            fontSize: "16px",
                            lineHeight: value,
                        }}
                    >
                        Plataforma de Logística para gerenciamento de cargas, rotas,
                        motoristas e operações de transporte. Altura de linha: {value}.
                    </p>
                </div>
            ))}
        </section>
    ),
};

export const Layout: Story = {
    render: () => (
        <section>
            <h1>Layout</h1>
            <h2>Espaçamentos</h2>

            {Object.entries(theme.spacing).map(([name, value]) => (
                <div
                    key={name}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: theme.spacing.l,
                        marginBottom: theme.spacing.l,
                    }}
                >
                    <code style={{ width: "150px" }}>
                        {`spacing.${name}`}
                    </code>

                    <div
                        title={`${name}: ${value}`}
                        style={{
                            width: value,
                            height: "24px",
                            flexShrink: 0,
                            backgroundColor: theme.colors.brand.primary,
                        }}
                    />

                    <span>{value}</span>
                </div>
            ))}
        </section>
    ),
};