import type { HTMLAttributes } from "react";

export type StatusBadgeVariant =
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "neutral";

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: StatusBadgeVariant;
}