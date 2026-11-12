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

export const StatusPanel = styled.section<{ $status: "checking" | "online" | "offline" }>`
  border: 1px solid ${({ $status }) =>
    $status === "online"
      ? "rgba(54, 194, 117, 0.5)"
      : $status === "offline"
        ? "rgba(239, 83, 80, 0.55)"
        : "rgba(247, 147, 30, 0.5)"};
  border-left: 4px solid ${({ $status }) =>
    $status === "online" ? "#36c275" : $status === "offline" ? "#ef5350" : "#f7931e"};
  background: rgba(5, 16, 29, 0.62);
  margin-bottom: 2.5rem;
  padding: 1.25rem 1.4rem;
`;

export const StatusTitle = styled.h2`
  color: #ffffff;
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: 1rem;
  letter-spacing: 0.04em;
  margin: 0 0 0.6rem;
`;

export const StatusDescription = styled.p`
  color: #cbd5e1;
  font-size: 1rem;
  line-height: 1.55;
  margin: 0;
`;

export const StatusFooter = styled.div`
  align-items: center;
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin-top: 1rem;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const StatusMeta = styled.span`
  color: #94a3b8;
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: 0.78rem;
`;

export const RefreshButton = styled.button`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.55rem 0.75rem;

  &:hover:not(:disabled) {
    border-color: #f7931e;
    color: #f7931e;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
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
