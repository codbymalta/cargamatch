import type { ReactNode } from "react";

export interface TerminalPanelProps {
    title: string;
    children: ReactNode;
    action?: ReactNode;
}