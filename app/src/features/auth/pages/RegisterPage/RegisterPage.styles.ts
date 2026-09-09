

import styled from "styled-components";


export const ProgressInfo = styled.div`
    text-align: right;

    p{
        color: ${({ theme }) => theme.colors.text.secondary};
        font-size: ${({ theme }) => theme.typography.fontSize.s};
        font-weight:${({ theme }) => theme.typography.fontWeight.semibold};
        letter-spacing: 1px;
        margin: 0 0 ${({ theme }) => theme.spacing.xs};
    }
    span {
        color: ${({ theme }) => theme.colors.brand.primary};
        font-size:  ${({ theme }) => theme.typography.fontSize.l};
        font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    }
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.l};
    > button {
  margin-top: ${({ theme }) => theme.spacing.s};
}
`;

export const FormRow = styled.div`
    display: flex;
    gap:${({ theme }) => theme.spacing.l};

    @media (max-width: 650px) {
        flex-direction: column;}
`;

export const ProgressContainer = styled.div`
    margin-bottom: ${({ theme }) => theme.spacing.xl};
`;