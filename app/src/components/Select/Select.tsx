import type { SelectProps } from "./Select.types";
import { StyledSelect } from "./Select.styles";

export function Select({ children, ...props }: SelectProps) {
    return <StyledSelect {...props}>{children}</StyledSelect>;
}