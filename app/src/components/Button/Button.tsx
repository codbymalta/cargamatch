import { StyledButton } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

export function Button(props: ButtonProps) {
  return <StyledButton {...props} />;
}