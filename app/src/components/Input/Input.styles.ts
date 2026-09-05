import styled from "styled-components";

export const StyledInput = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.m};
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size:${({ theme }) => theme.typography.fontSize.m};
  outline: none;
  transition: border-color 0.2s;
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};

  &:focus {
    border-color: ${({ theme }) => theme.colors.brand.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;