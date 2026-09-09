import styled from "styled-components";

export const StyledSelect = styled.select`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.m};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  background-color: rgba(0, 0, 0, 0.35);
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.brand.primary};
  }

  option {
    background-color: ${({ theme }) => theme.colors.background.primary};
  }
`;
