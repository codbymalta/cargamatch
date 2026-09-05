import styled from "styled-components";

export const StyledButton = styled.button`
    width: 100%;
    padding:${({ theme }) => theme.spacing.m};
    background: transparent;
    border: 1px solid ${({ theme }) => theme.colors.brand.primary};
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.m};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: 1px;
    cursor: pointer;
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    transition: background-color 0.3s, color 0.3s;

    &:hover {
      background-color: ${({ theme }) => theme.colors.brand.primary};
      color: ${({ theme }) => theme.colors.background.primary};
      }
      `;