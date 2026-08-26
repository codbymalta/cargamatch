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
    padding: 32px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;

    color: #b0bec5;
    text-align: center;
`;

export const LoadingSpinner = styled.span`
    width: 32px;
    height: 32px;

    border: 3px solid #1c3d5a;
    border-top-color: #f57c00;
    border-radius: 50%;

    animation: ${spin} 0.8s linear infinite;

    @media (prefers-reduced-motion: reduce) {
        animation-duration: 1.8s;
    }
`;

export const LoadingMessage = styled.p`
    margin: 0;

    color: #b0bec5;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
`;