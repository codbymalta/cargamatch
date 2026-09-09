import type { ReactNode } from "react";

export interface TerminalHeaderProps {
    icon: string;
    title: string;
    variant: "login" | "register";
    children?: ReactNode;
}