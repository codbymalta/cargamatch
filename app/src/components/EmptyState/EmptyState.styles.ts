import styled from "styled-components";

export const EmptyStateContainer = styled.div`
    width: 100%;
    min-height: 180px;
    padding: ${({ theme }) => theme.spacing.xl};

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;

    border: 1px dashed ${({ theme }) => theme.colors.brand.secondary};
    background-color: rgba(8, 23, 40, 0.5);
    color: ${({ theme }) => theme.colors.text.secondary};
    text-align: center;
`;

export const EmptyStateIcon = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: 2rem;
`;

export const EmptyStateTitle = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.l};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 0.8px;
    text-transform: uppercase;
`;

export const EmptyStateDescription = styled.p`
    max-width: 480px;
    margin: 0;

    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 0.85rem;
    line-height: 1.5;
`;

export const EmptyStateAction = styled.div`
    width: fit-content;
    margin-top: ${({ theme }) => theme.spacing.s};
`;
