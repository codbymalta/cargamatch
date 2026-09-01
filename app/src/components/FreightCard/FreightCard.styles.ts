import styled from "styled-components";
import { Card } from "../Card/Card";

export const FreightCardContainer = styled(Card)`
    width: 100%;
    max-width: 470px;
    padding: 0;
    overflow: hidden;

    border-left: 3px solid
        ${({ theme }) => theme.colors.brand.primary};
`;

export const CardHeader = styled.header`
    padding: 18px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    border-bottom: 1px solid ${({ theme }) => theme.colors.brand.secondary};
`;

export const FreightId = styled.span`
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: 0.7rem;
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 0.6px;
    text-transform: uppercase;
`;

export const FreightSummary = styled.section`
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;

    border-bottom: 1px solid ${({ theme }) => theme.colors.brand.secondary};
`;

export const CargoTitle = styled.h2`
    margin: 0;

    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.l};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    text-transform: uppercase;
`;

export const CompanyName = styled.p`
    margin: 0;

    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    text-transform: uppercase;
`;

export const FreightDetails = styled.div`
    padding: 18px 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
`;

export const DetailGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.xs};
`;

export const DetailLabel = styled.span`
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    text-transform: uppercase;
`;

export const DetailValue = styled.p`
    margin: 0;

    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

export const PriceValue = styled(DetailValue)`
    color: ${({ theme }) => theme.colors.brand.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const ActionContainer = styled.div`
    padding: 0 20px 18px;
`;