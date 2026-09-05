import {
  RoleButton,
  RoleSelectorContainer,
} from "./RoleSelector.styles";
import type { RoleSelectorProps } from "./RoleSelector.types";

export function RoleSelector({
  variant,
  value,
  onChange,
}: RoleSelectorProps) {
  return (
    <RoleSelectorContainer $variant={variant}>
      <RoleButton
        type="button"
        $variant={variant}
        $isActive={value === "motorista"}
        onClick={() => onChange("motorista")}
        aria-pressed={value === "motorista"}
      >
        <span className="material-icons">local_shipping</span>
        <span>MOTORISTA</span>

      </RoleButton>

      <RoleButton
        type="button"
        $variant={variant}
        $isActive={value === "despachante"}
        onClick={() => onChange("despachante")}
        aria-pressed={value === "despachante"}
      >
        <span className="material-icons">apartment</span>
        <span>DESPACHANTE</span>
      </RoleButton>
    </RoleSelectorContainer>
  );
}
