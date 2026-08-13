import { ButtonProps } from "./Button.types";   
import { StyledButton } from "./Button.styles";

export function Button({
    children,
    type = "button",
    onClick,
}: ButtonProps) {
    return (
        <StyledButton type={type} onClick={onClick}>
            {children}
        </StyledButton>
    );
}