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
                    gap: "24px",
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