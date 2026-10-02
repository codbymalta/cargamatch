import styled from "styled-components";
import type { UserRole } from "../../types/auth.types";

export const LoginContainer = styled.main<{ $role: UserRole }>`
  --auth-accent: ${({ $role }) =>
    $role === "motorista" ? "#f59e0b" : "#22b8cf"};
  --auth-accent-soft: ${({ $role }) =>
    $role === "motorista" ? "rgba(245, 158, 11, 0.16)" : "rgba(34, 184, 207, 0.16)"};
  --auth-contrast: #081728;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: #081728;
  background-image:
    linear-gradient(90deg, rgba(4, 14, 25, 0.94) 0%, rgba(4, 14, 25, 0.78) 48%, rgba(4, 14, 25, 0.54) 100%),
    url(${({ $role }) =>
      $role === "motorista" ? "/login-driver.jpg" : "/login-dispatcher.jpg"});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  @media (max-width: 650px) {
    align-items: flex-start;
    padding-top: 32px;
    background-image:
      linear-gradient(rgba(4, 14, 25, 0.94), rgba(4, 14, 25, 0.9)),
      url(${({ $role }) =>
        $role === "motorista" ? "/login-driver.jpg" : "/login-dispatcher.jpg"});
  }
`;

export const TerminalCard = styled.section`
  width: 100%;
  max-width: 450px;
  padding: 40px;
  background: rgba(8, 23, 40, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-left: 4px solid var(--auth-accent);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(10px);

  @media (max-width: 650px) {
    padding: 28px 24px;
  }
`;

export const Eyebrow = styled.p`
  margin: 0 0 8px;
  color: var(--auth-accent);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 1.2px;
`;

export const Title = styled.h1`
  margin: 0 0 12px;
  padding-bottom: 13px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 1.3rem;
  letter-spacing: 1px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    color: #b0bec5;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.5px;
  }
`;

export const Description = styled.p`
  margin: 0 0 28px;
  color: #c2d1dc;
  font-size: 0.92rem;
  line-height: 1.5;
`;
