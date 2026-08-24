import styled from "styled-components";
import type { StatusBadgeVariant } from "./StatusBadge.types";

interface StyledStatusBadgeProps {
    $variant: StatusBadgeVariant;
}

const variantColors: Record<
    StatusBadgeVariant,
    {
        color: string;
        border: string;
        background: string;
    }
> = {
    success: {
        color: "#00c853",
        border: "#00c853",
        background: "rgba(0, 200, 83, 0.08)",
    },
    warning: {
        color: "#f57c00",
        border: "#f57c00",
        background: "rgba(245, 124, 0, 0.08)",
    },
    danger: {
        color: "#d32f2f",
        border: "#d32f2f",
        background: "rgba(211, 47, 47, 0.08)",
    },
    info: {
        color: "#64b5f6",
        border: "#64b5f6",
        background: "rgba(100, 181, 246, 0.08)",
    },
    neutral: {
        color: "#b0bec5",
        border: "#455a64",
        background: "rgba(176, 190, 197, 0.08)",
    },
};

export const StyledStatusBadge = styled.span<StyledStatusBadgeProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    padding: 4px 8px;

    border: 1px solid
        ${({ $variant }) => variantColors[$variant].border};
    background-color: ${({ $variant }) =>
        variantColors[$variant].background};
    color: ${({ $variant }) => variantColors[$variant].color};

    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    line-height: 1;
    text-transform: uppercase;
`;