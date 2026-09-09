import styled from 'styled-components';

export const Header = styled.header`
    display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(247, 147, 30, 0.3);
  padding-bottom: 1rem;
`;

export const BrandTitle = styled.div`
  font-weight: 800;
  font-size: 1.2rem;
  color: #ffffff;
`;

export const BrandSub = styled.div`
  font-size: 0.7rem;
  color: #f7931e;
  letter-spacing: 1px;
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

export const NavLink = styled.a`
  color: #f7931e;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
`;

export const BtnPrimary = styled.button`
  background: #f7931e;
  color: #000000;
  border: none;
  padding: 0.65rem 1.4rem;
  font-weight: 700;
  cursor: pointer;
`;