import styled from "styled-components";

export const StyledInput = styled.input`
  width: 100%;
  padding: 13px;
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.95rem;
  outline: none;
  box-sizing: border-box;

  &:focus {
    border-color: var(--auth-accent, #f57c00);
    box-shadow: 0 0 0 3px var(--auth-accent-soft, rgba(245, 124, 0, 0.16));
  }

  &::placeholder {
    color: #b0bec5;
  }
`;
