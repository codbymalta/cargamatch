import styled from "styled-components";

export const FieldContainer = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.s};

    label {
        display: flex;
        align-items: center;
        color: ${({ theme }) => theme.colors.text.secondary};
        font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
        font-size: 0.875rem;
        font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
        letter-spacing: 0.5px;

        &::before {
        width: 8px;
        height: 8px;
        margin-right: ${({ theme }) => theme.spacing.s};
        background-color: ${({ theme }) => theme.colors.brand.primary};
        content: "";
        display: inline-block;
        }
    }
`;
