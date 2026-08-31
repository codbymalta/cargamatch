
import Link from "next/link";
import { styled } from "styled-components";

export const FooterContainer = styled.footer`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    margin-top: ${({ theme }) => theme.spacing.xl};
    padding-top:${({ theme }) => theme.spacing.l};
    border-top: 1px solid  ${({ theme }) => theme.colors.border.subtle};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    

`;

export const FooterMessage = styled.p`

    margin: 0;
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 0.8rem;
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 0.5px;
`;

export const FooterLink = styled(Link)`
    color:${({ theme }) => theme.colors.brand.primary};
    font-size: 0.85rem;
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 0.5px;
    text-decoration: none;

    &:hover {
        color:${({ theme }) => theme.colors.text.primary};
    }
`;