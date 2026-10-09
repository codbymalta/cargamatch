import styled from "styled-components";
import { Button } from "@/src/components/Button/Button";

export const PageContainer = styled.main`
    box-sizing: border-box;

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    width: 100%;
    min-height: 100vh;
    padding: ${({ theme }) => theme.spacing.l};
    background-color: ${({ theme }) => theme.colors.background.primary};
    
    @media (max-width: 650px) {
        padding: ${({ theme }) => theme.spacing.m};
    }
`;

export const PageContent = styled.div`
    width: 100%;
    max-width: 100%;
    margin: ${({ theme }) => theme.spacing.l} auto 0;
`;

export const PageHeader = styled.header`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: ${({ theme }) => theme.spacing.l};
    padding-bottom: ${({ theme }) => theme.spacing.l};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};

    @media (max-width: 650px) {
        flex-direction: column;
        align-items: stretch;
    }
`;

export const TitleRow = styled.div`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.m};
`;

export const TitleIcon = styled.span`
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
`;

export const PageTitle = styled.h1`
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const PageSubtitle = styled.p`
    margin: ${({ theme }) => theme.spacing.s} 0 0;
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const RefreshButton = styled(Button)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.s};
    width: auto;
    flex-shrink: 0;
    @media (max-width: 650px) {
        width: 100%;
    }
`;

export const FiltersSection = styled.section`
    margin-top: ${({ theme }) => theme.spacing.l};
`;

export const FilterGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing.l};

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

export const ResultsSection = styled.section`
    margin-top: ${({ theme }) => theme.spacing.l};
`;