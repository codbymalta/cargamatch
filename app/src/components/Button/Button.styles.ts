import styled from "styled-components";

export const StyledButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text.primary};

  border: none;
  padding: 12px 20px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;