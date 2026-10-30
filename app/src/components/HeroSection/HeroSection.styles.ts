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

  @media (max-width: 600px) {
    padding: 1.5rem;
    background-position: center;
  }
`;

export const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 650px;
  margin-top: auto;
  margin-bottom: auto;
`;

export const StatusLog = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  color: #a0aec0;
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2.5rem;

  @media (max-width: 600px) {
    font-size: 1rem;
    line-height: 1.7;
  }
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

  @media (max-width: 600px) {
    button {
      width: 100%;
      padding: 0.95rem 1.5rem;
    }
  }
`;
