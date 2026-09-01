import styled from "styled-components";
import type { DefaultTheme } from "styled-components";
import type { StatusBadgeVariant } from "./StatusBadge.types";

interface StyledStatusBadgeProps {
    $variant: StatusBadgeVariant;
}

function getVariantColor(
    variant: StatusBadgeVariant,
    theme: DefaultTheme,
) {
    const variantColors: Record<StatusBadgeVariant, string> = {
        success: theme.colors.status.online,
        warning: theme.colors.status.warning,
        danger: theme.colors.status.error,
        info: "#64b5f6",
        neutral: theme.colors.text.secondary,
    };

    return variantColors[variant];
}

const variantBackgrounds: Record<StatusBadgeVariant, string> = {
    success: "rgba(0, 200, 83, 0.08)",
    warning: "rgba(255, 179, 0, 0.08)",
    danger: "rgba(211, 47, 47, 0.08)",
    info: "rgba(100, 181, 246, 0.08)",
    neutral: "rgba(176, 190, 197, 0.08)",
};

export const StyledStatusBadge = styled.span<StyledStatusBadgeProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    padding: ${({ theme }) => theme.spacing.xs}
        ${({ theme }) => theme.spacing.s};

    border: 1px solid
        ${({ $variant, theme }) => getVariantColor($variant, theme)};
    background-color: ${({ $variant }) => variantBackgrounds[$variant]};
    color: ${({ $variant, theme }) => getVariantColor($variant, theme)};

    font-size: 0.7rem;
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 0.5px;
    line-height: 1;
    text-transform: uppercase;
`;
