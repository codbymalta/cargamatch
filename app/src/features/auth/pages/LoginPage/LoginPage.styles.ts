import styled from "styled-components";

export const LoginContainer = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: #081728;
`;

export const TerminalCard = styled.section`
  width: 100%;
  max-width: 450px;
  padding: 40px;
  background: linear-gradient(180deg, #0d2035 0%, #081728 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 4px solid #f57c00;
  box-shadow: 0 24px 40px rgba(0, 0, 0, 0.45);
`;

export const Title = styled.h1`
  margin: 0 0 32px;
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