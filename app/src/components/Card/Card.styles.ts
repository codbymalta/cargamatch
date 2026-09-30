import styled from "styled-components";

export const StyledCard = styled.div`
    padding: ${({ theme }) => theme.spacing.l};
    background: ${({ theme }) => theme.colors.background.card};
    border: 1px solid ${({ theme }) => theme.colors.brand.secondary};
    color: ${({ theme }) => theme.colors.text.primary};
`;
