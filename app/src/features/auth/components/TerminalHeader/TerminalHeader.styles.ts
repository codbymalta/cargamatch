import styled from "styled-components";


export const HeaderContainer = styled.header<{
  $variant: "login" | "register";
}>`
    display:flex;
    align-items: ${({ $variant }) =>
    $variant === "login" ? "center" : "flex-end"};
    justify-content: space-between;
    margin-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? theme.spacing.xl : theme.spacing.l};
    padding-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? theme.spacing.m : "0"};
    border-bottom: ${({ $variant, theme }) =>
    $variant === "login" ? `1px solid ${theme.colors.border.subtle}` : "none"};

    @media (max-width: 650px) {
      flex-direction: ${({ $variant }) =>
        $variant === "register" ? "column" : "row"};
      align-items: ${({ $variant }) =>
        $variant === "register" ? "flex-start" : "center"};
      gap: ${({ $variant, theme }) =>
        $variant === "register" ? theme.spacing.m : "0"};
    }
`;

export const HeaderTitle = styled.div<{
  $variant: "login" | "register";
}>`
        display: flex;
        align-items: center;
        gap: ${({ theme }) => theme.spacing.m};
         color:${({ theme }) => theme.colors.text.primary};
         font-family: ${({ theme }) => theme.typography.fontFamily.secondary};

              .material-icons {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: ${({ $variant }) =>
      $variant === "login" ? "1.8rem" : "2rem"};
  }
`;

export const HeaderText = styled.h1<{
  $variant: "login" | "register";
}>`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ $variant }) =>
    $variant === "login" ? "1.3rem" : "1.5rem"};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: 1px;
`;
