import styled from "styled-components";

export const RoleSelectorContainer = styled.div<{
  $variant: "login" | "register";
}>`
  display: flex;
  gap: ${({ $variant, theme }) =>
    $variant === "register" ? theme.spacing.l : theme.spacing.m};
  margin-bottom:${({ theme }) => theme.spacing.xl};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};

  @media (max-width: 650px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.s};
  }
`;

export const RoleButton = styled.button<{
  $isActive: boolean;
  $variant: "login" | "register";
}>`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.m};
  border: ${({ $isActive, theme }) =>
    $isActive
      ? "2px solid var(--auth-accent, " + theme.colors.brand.primary + ")"
      : "1px solid rgba(255, 255, 255, 0.15)"};
  background: ${({ $isActive }) =>
    $isActive ? "var(--auth-accent-soft, transparent)" : "transparent"};
  color: ${({ $isActive, theme }) =>
    $isActive
      ? "var(--auth-accent, " + theme.colors.brand.primary + ")"
      : theme.colors.brand.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ $variant }) =>
    $variant === "register" ? "0.85rem" : "0.8rem"};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: color 0.3s, border-color 0.3s, transform 0.3s;

  &:hover {
    border-color: ${({ theme }) =>
      "var(--auth-accent, " + theme.colors.brand.primary + ")"};
    color: ${({ theme }) =>
      "var(--auth-accent, " + theme.colors.brand.primary + ")"};
    transform: scale(${({ $variant }) =>
      $variant === "register" ? "1.03" : "1.02"});
  }

    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.s};

    .material-icons {
    font-size: ${({ $variant }) =>
      $variant === "register" ? "1.3rem" : "1.2rem"};
    color: inherit;
}
`;
