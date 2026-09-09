import type { TerminalPanelProps } from "./TerminalPanel.types";
import {
    PanelContainer,
    PanelContent,
    PanelHeader,
    PanelTitle,
} from "./TerminalPanel.styles";

export function TerminalPanel({
    title,
    children,
    action,
}: TerminalPanelProps) {
    return (
        <PanelContainer>
            <PanelHeader>
                <PanelTitle>{title}</PanelTitle>
                {action}
            </PanelHeader>
            <PanelContent>{children}</PanelContent>
        </PanelContainer>


    );
}