import styled from "styled-components";


export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.l};
  > button {
  margin-top: ${({ theme }) => theme.spacing.s};
}
`;