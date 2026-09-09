import styled from "styled-components";

export const AuthContainer = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: ${({ theme }) => theme.colors.background.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
`;

export const AuthCard = styled.section<{
  $size: "login" | "register";
}>`
  width: 100%;
  max-width: ${({ $size }) => ($size === "login" ? "450px" : "850px")};
  min-height: ${({ $size }) => ($size === "register" ? "800px" : "auto")};
  padding: ${({ theme }) => theme.spacing.xxl};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.background.card} 0%,
    ${({ theme }) => theme.colors.background.primary} 100%
  );
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-left: 4px solid ${({ theme }) => theme.colors.brand.primary};
  box-shadow: 0 24px 40px rgba(0, 0, 0, 0.45);

  @media (max-width: ${({ $size }) =>
    $size === "login" ? "480px" : "650px"}) {
    min-height: auto;
    padding: ${({ theme }) => theme.spacing.l};
  }
`;
