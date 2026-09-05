
import type { FooterProps } from "./Footer.types";
import {
    FooterContainer,
    FooterLink,
    FooterMessage,
} from "./Footer.styles"

export function Footer({
    message, linkLabel, href, variant
}: FooterProps) {
    return (
        <FooterContainer $variant={variant}>
            <FooterMessage>{message}</FooterMessage>
            <FooterLink href={href}>{linkLabel}</FooterLink>
        </FooterContainer>
    );
}

