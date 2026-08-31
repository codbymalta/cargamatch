import styled from "styled-components";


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