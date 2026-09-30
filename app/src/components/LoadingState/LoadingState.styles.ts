import styled, { keyframes } from "styled-components";

const spin = keyframes`
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
`;

export const LoadingStateContainer = styled.div`
    width: 100%;
    min-height: 180px;
    padding: ${({ theme }) => theme.spacing.xl};

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;

    color: ${({ theme }) => theme.colors.text.secondary};
    text-align: center;
`;

export const LoadingSpinner = styled.span`
    width: 32px;
    height: 32px;

    border: 3px solid ${({ theme }) => theme.colors.brand.secondary};
    border-top-color: ${({ theme }) => theme.colors.brand.primary};
    border-radius: 50%;

    animation: ${spin} 0.8s linear infinite;

    @media (prefers-reduced-motion: reduce) {
        animation-duration: 1.8s;
    }
`;

export const LoadingMessage = styled.p`
    margin: 0;

    color: ${({ theme }) => theme.colors.text.secondary};
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
`;
