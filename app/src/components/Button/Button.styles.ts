import styled from "styled-components";

export const StyledButton = styled.button`
  width: 100%;
  padding: 13px;
  background: transparent;
  border: 1px solid var(--auth-accent, #f57c00);
  color: var(--auth-accent, #f57c00);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;

  &:hover {
    background-color: var(--auth-accent, #f57c00);
    color: var(--auth-contrast, #081728);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`;
