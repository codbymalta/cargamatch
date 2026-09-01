
import type { FooterProps } from "./Footer.types";
import {
    FooterContainer,
    FooterLink,
    FooterMessage,
} from "./Footer.styles"

export function Footer({
    message, linkLabel, href,
}: FooterProps) {
    return (
        <FooterContainer>
            <FooterMessage>{message}</FooterMessage>
            <FooterLink href={href}>{linkLabel}</FooterLink>
        </FooterContainer>
    );
}

