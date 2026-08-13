import styled from "styled-components";

export const StyledInput = styled.input `
    width: 100%;
    padding: 13px;
    background-color: rgba(0,0,0,0.35);
    border: 1px solid rgba (255,255,255,0.08);
    color: #ffffff;
    fount-size: 0.95rem;
    outline: none;

    &:focus {
    border-color: #f57c00;
    }

    &::placeholder {
    color: #b0bec5;
    }

`;

    

