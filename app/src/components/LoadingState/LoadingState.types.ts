import type { HTMLAttributes, ReactNode } from "react";

export interface LoadingStateProps extends HTMLAttributes<HTMLDivElement> {
    message?: ReactNode;
}