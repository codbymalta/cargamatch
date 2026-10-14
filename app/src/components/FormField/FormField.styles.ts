import styled from "styled-components";

export const FieldContainer = styled.div`
    
    min-width: 0;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.s};

    label {
        display: flex;
        align-items: center;
        color: ${({ theme }) => theme.colors.text.secondary};
        font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
        font-size: ${({ theme }) => theme.typography.fontSize.xs};
        font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
        letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
        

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