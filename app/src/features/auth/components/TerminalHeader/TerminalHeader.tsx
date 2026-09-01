import type { TerminalHeaderProps } from "./TerminalHeader.types";

export function TerminalHeader({

    icon,
    title,
    children,
}: TerminalHeaderProps) {
    return (
        <header>
            <div>
                <span className="material-icons">{icon}</span>
                <h1>{title}</h1>
            </div>

            {children}
        </header>
    );
}