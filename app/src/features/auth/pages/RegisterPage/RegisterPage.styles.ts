import { link } from "fs";
import Link from "next/link";
import styled from "styled-components";


export const RegisterContainer = styled.main`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background-color: #081728;
`;

export const RegisterCard = styled.section`
    width: 100%;
    max-width: 850px;
    padding: 40px;
    background: linear-gradient(180deg, #0d2035 0%, #081728 100%);
    border: 1px solid rgba(255,255,255,0.08);
    border-left: 4px solid #f57c00;
    box-shadow: 0 24px 40px rgba(0,0,0,0.45);
`;

export const Header = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-botton: 24px;

    .material-icons {
        color: #f57c00;
        font-size: 2rem;
    }
`;

export const HeaderTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 13;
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
    margin-botton: 32px;
`;

export const ProgressFill = styled.div<{ $percentage: number }> `
    height: 100%;
    background-color: #f57c00;
    transition: widht 0.3s ease;
    width: ${({ $percentage }) => $percentage};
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
            display: incline-block;
            width: 8px;
            height: 8px;
            background-color: #f57c00;
            margin-right: 8px;
            
        }
    }
`;
export const Footer = styled.div`
    margin-top: 32px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

export const FooterText = styled.p`
    color: #b0bec5;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    margin: 0;
`;
export const FooterLink = styled(Link)`
    color: #f57c00;
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    transition: color 0.3s;

    &:hover {
        color: #ffffff;
    }
`;