import styled from 'styled-components';

export const Container = styled.div` 
  min-height: 100vh;
  width: 100%;
  
  background-image: linear-gradient(
      to right,
      rgba(10, 17, 26, 0.95) 0%,   /* Escuro forte no canto esquerdo (onde fica o texto) */
      rgba(10, 17, 26, 0.8) 60%,   /* Mantém o escuro até terminar a área do texto */
      transparent 80%              /* A partir daqui o degradê some e mostra o caminhão limpo */
    ),
    url('/bg-hero.jpg');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2rem 4rem;
  box-sizing: border-box;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 3px solid rgba(247, 147, 30, 0.3);
  padding-bottom: 1rem;
`;

export const BrandTitle = styled.div`
  font-weight: 800;
  font-size: 1.3rem;
  color: #ffffff;
`;

export const BrandSub = styled.div`
  font-size: 0.8rem;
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

export const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 650px;
  margin-top: auto;
  margin-bottom: auto;
`;

export const Badge = styled.div`
  display: inline-block;
  border: 1px solid #f7931e;
  color: #f7931e;
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  width: fit-content;
  margin-bottom: 1.5rem;
`;

export const MainTitle = styled.h1`
  font-size: 3.2rem;
  font-weight: 900;
  line-height: 1.1;
  text-transform: uppercase;
  margin-bottom: 1.5rem;

  span {
    color: #f7931e;
    display: block;
  }
`;

export const StatusLog = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  color: #a0aec0;
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2.5rem;
`;

export const Actions = styled.div`
  display: flex;
  gap: 1rem;

  button {
    width: fit-content;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    padding: 0.95rem 4.3rem;
    }

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`;

export const Footer = styled.footer`
  border-top: 3px solid rgba(255, 255, 255, 0.1);
  padding-top: 1rem;
  font-size: 0.75rem;
  color: #718096;

  span {
    color: #f7931e;
    font-weight: 700;
  }
`;
