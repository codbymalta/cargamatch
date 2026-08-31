import styled from "styled-components";

export const RoleSelectorContainer = styled.div`
  display: flex;
  gap:  ${({ theme }) => theme.spacing.m};
  margin-bottom:${({ theme }) => theme.spacing.xl};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
`;

export const RoleButton = styled.button<{ $isActive: boolean }>`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.m};
  border: ${({ $isActive, theme }) =>
    $isActive
      ? `2px solid ${theme.colors.brand.primary}`
      : "1px solid rgba(255, 255, 255, 0.15)"};
  background: transparent;
  color: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.brand.primary : theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: 0.8rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: 0.5px;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.brand.primary};
    color: ${({ theme }) => theme.colors.brand.primary};
  }
`;