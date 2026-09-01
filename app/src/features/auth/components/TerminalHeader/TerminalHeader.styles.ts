import styled from "styled-components";


export const HeaderContainer = styled.header<{
  $variant: "login" | "register";
}>`
    display:flex;
    align-items: ${({ $variant }) =>
    $variant === "login" ? "center" : "flex-end"};
    justify-center:space-between;
    margin-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? theme.spacing.xl : theme.spacing.l};
    align-center: center;
    padding-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? theme.spacing.m : "0"};
  border-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? `1px solid ${theme.colors.border.subtle}` : "none"};
`;

export const HeaderTitle = styled.div`
        display: flex;
        align-center: center;
        gap: ${({ theme }) => theme.spacing.m};
         color:${({ theme }) => theme.colors.text.primary};
         font-family: ${({ theme }) => theme.typography.fontFamily.primary};

              .material-icons {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: 2rem;
  }
`;

export const HeaderText = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: 1px;
`;