import type { FormFieldProps } from "./FormField.types";
import { FieldContainer } from "./FormField.styles";

export function FormField({
    label,
    htmlFor,
    children,
}: FormFieldProps) {
    return (
        <FieldContainer>
            <label htmlFor={htmlFor}>{label}</label>
            {children}
        </FieldContainer>
    );
}