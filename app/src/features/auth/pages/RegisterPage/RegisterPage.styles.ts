

import styled from "styled-components";



export const Header = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 24px;

    .material-icons {
        color: #f57c00;
        font-size: 2rem;
    }
`;

export const HeaderTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 13px;
    color: #ffffff;
`;

export const Title = styled.h1`
    margin: 0;
    color: #ffffff;
    font-size: 1.5rem;
    letter-spacing: 1px;
`;

export const ProgressInfo = styled.div`
    text-align: right;

    p{
        color: #b0bec5;
        font-size: 0.75rem;
        font-weight: 500;
        letter-spacing: 1px;
        margin: 0 0 4px;
    }
    span {
        color: #f57c00;
        font-size: 1.1rem;
        font-weight: 700;
    }
`;

export const ProgressBar = styled.div`
    width: 100%;
    height: 4px;
    background-color: rgba(255, 255, 255, 0.08);
    margin-bottom: 32px;
`;

export const ProgressFill = styled.div<{ $percentage: number }> `
    height: 100%;
    background-color: #f57c00;
    transition: width 0.3s ease;
    width: ${({ $percentage }) => $percentage}%;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const FormRow = styled.div`
    display: flex;
    gap: 24px;

    @media (max-width: 650px) {
        flex-direction: column;}
`;

export const Field = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 8px;

    label {
    display: flex;
    align-items: center;
    color: #b0bec5;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.5px;

        &::before {
            content: "";
            display: inline-block;
            width: 8px;
            height: 8px;
            background-color: #f57c00;
            margin-right: 8px;
            
        }
    }
`;