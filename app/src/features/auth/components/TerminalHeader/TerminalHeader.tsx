import type { TerminalHeaderProps } from "./TerminalHeader.types";
import {
    HeaderContainer,
    HeaderText,
    HeaderTitle,
} from "./TerminalHeader.styles";

export function TerminalHeader({

    icon,
    title,
    variant,
    children,
}: TerminalHeaderProps) {
    return (
        <HeaderContainer $variant={variant}>
            <HeaderTitle $variant={variant}>
                <span className="material-icons">{icon}</span>
                <HeaderText $variant={variant}>{title}</HeaderText>
            </HeaderTitle>

            {children}
        </HeaderContainer>
    );
}