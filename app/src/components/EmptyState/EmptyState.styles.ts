import styled from "styled-components";

export const EmptyStateContainer = styled.div`
    width: 100%;
    min-height: 180px;
    padding: 32px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;

    border: 1px dashed #1c3d5a;
    background-color: rgba(8, 23, 40, 0.5);
    color: #b0bec5;
    text-align: center;
`;

export const EmptyStateIcon = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    color: #f57c00;
    font-size: 2rem;
`;

export const EmptyStateTitle = styled.h2`
    margin: 0;
    color: #ffffff;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
`;

export const EmptyStateDescription = styled.p`
    max-width: 480px;
    margin: 0;

    color: #b0bec5;
    font-size: 0.85rem;
    line-height: 1.5;
`;

export const EmptyStateAction = styled.div`
    width: fit-content;
    margin-top: 8px;
`;