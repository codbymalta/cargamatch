import styled from "styled-components";

export const ProgressTrack = styled.div`
    width: 100%;
    height : ${({ theme }) => theme.spacing.xs};
    background-color: ${({ theme }) => theme.colors.border.subtle};

`;

export const ProgressFill = styled.div<{ $value: number }>`
    width: ${({ $value }) => $value}%;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.brand.primary};
    transition: width 0.3s ease;
`;