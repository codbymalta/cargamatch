import styled from "styled-components";
import { Card } from "@/src/components/Card/Card";

export const PanelContainer = styled.section`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.l};
`;

export const ApplicationCard = styled(Card)`
    padding: 0;
    overflow: hidden;
    border-left: 3px solid ${({ theme }) => theme.colors.brand.primary};
`;

export const CardHeader = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({ theme }) => theme.spacing.m};
    padding: ${({ theme }) => theme.spacing.m}
        ${({ theme }) => theme.spacing.l};
    border-bottom: 1px solid ${({ theme }) => theme.colors.brand.secondary};

    @media (max-width: 650px) {
        align-items: flex-start;
        flex-direction: column;
    }
`;

export const DispatcherInfo = styled.div`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.s};
`;

export const DispatcherIcon = styled.span`
    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
`;

export const DispatcherName = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.m};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    text-transform: uppercase;
`;

export const DetailsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: ${({ theme }) => theme.spacing.l};

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
        gap: ${({ theme }) => theme.spacing.l};
    }
`;

export const DetailGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.s};
    padding: 0 ${({ theme }) => theme.spacing.l};
    border-left: 1px solid ${({ theme }) => theme.colors.brand.secondary};

    &:first-child {
        padding-left: 0;
        border-left: 0;
    }

    &:last-child {
        padding-right: 0;
    }

    @media (max-width: 650px) {
        padding: 0;
        border-left: 0;
    }
`;

export const DetailLabel = styled.span`
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    text-transform: uppercase;
`;

export const DetailValue = styled.span`
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.m};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

export const PriceValue = styled(DetailValue)`
    color: ${({ theme }) => theme.colors.brand.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const DateValue = styled(DetailValue)`
    color: ${({ theme }) => theme.colors.brand.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
`;

export const CardFooter = styled.footer`
    display: flex;
    justify-content: flex-end;
    padding: ${({ theme }) => theme.spacing.m} ${({ theme }) => theme.spacing.l};
    border-top: 1px solid ${({ theme }) => theme.colors.brand.secondary};
`;

export const RemoveButton = styled.button`
    padding: ${({ theme }) => theme.spacing.s} ${({ theme }) => theme.spacing.m};
    background: transparent;
    border: 1px solid ${({ theme }) => theme.colors.status.error};
    color: ${({ theme }) => theme.colors.status.error};
    cursor: pointer;
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    text-transform: uppercase;

    &:hover:not(:disabled) {
        background: ${({ theme }) => theme.colors.status.error};
        color: ${({ theme }) => theme.colors.background.primary};
    }

    &:disabled {
        cursor: wait;
        opacity: 0.65;
    }
`;
