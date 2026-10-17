import styled from "styled-components";

export const Header = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: ${({ theme }) => theme.spacing.l};
  padding-bottom: ${({ theme }) => theme.spacing.l};

  border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "brand logout"
      "nav nav"
      "account account";
    gap: ${({ theme }) => theme.spacing.m};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.m};

  @media (max-width: 800px) {
    grid-area: brand;
  }
`;

export const BrandIcon = styled.div`
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;

  border: 2px solid ${({ theme }) => theme.colors.brand.primary};
  color: ${({ theme }) => theme.colors.brand.primary};

  .material-icons {
    font-size: 28px;
  }
`;

export const BrandTitle = styled.div`
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
`;

export const BrandSub = styled.div`
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wider};
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.l};

  @media (max-width: 800px) {
    grid-area: nav;
    flex-wrap: wrap;
  }
`;

export const NavButton = styled.button<{ $active?: boolean }>`
  padding: ${({ theme }) => theme.spacing.s} 0;
  border: 0;
  border-bottom: 2px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.brand.primary : "transparent"};

  background: transparent;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.brand.primary : theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;
`;

export const PrimaryAction = styled.button`
  padding: ${({ theme }) => `${theme.spacing.s} ${theme.spacing.l}`};
  border: 0;

  background: ${({ theme }) => theme.colors.brand.primary};
  color: ${({ theme }) => theme.colors.background.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.m};

  @media (max-width: 800px) {
    display: contents;
  }
`;

export const AccountBadge = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.s};
  padding: ${({ theme }) => theme.spacing.s};

  border: 1px solid ${({ theme }) => theme.colors.brand.secondary};
  background: ${({ theme }) => theme.colors.background.card};
  color: ${({ theme }) => theme.colors.brand.primary};

  .material-icons {
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
  }

  @media (max-width: 800px) {
    grid-area: account;
    justify-self: end;
  }
`;

export const AccountText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  span {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  }

  strong {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.m};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  }
`;

export const LogoutButton = styled.button`
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;

  border: 2px solid ${({ theme }) => theme.colors.brand.primary};
  background: transparent;
  color: ${({ theme }) => theme.colors.brand.primary};
  cursor: pointer;

  .material-icons {
    font-size: 26px;
  }

  @media (max-width: 800px) {
    grid-area: logout;
    justify-self: end;
  }
`;
