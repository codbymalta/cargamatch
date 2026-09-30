"use client";

import { StyledStatusBadge } from "./StatusBadge.styles";
import type { StatusBadgeProps } from "./StatusBadge.types";

export function StatusBadge({
    variant = "neutral",
    children,
    ...props
}: StatusBadgeProps) {
    return (
        <StyledStatusBadge $variant={variant} {...props}>
            {children}
        </StyledStatusBadge>
    );
}