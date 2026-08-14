import {
  RoleButton,
  RoleSelectorContainer,
} from "./RoleSelector.styles";
import type { RoleSelectorProps } from "./RoleSelector.types";

export function RoleSelector({
  value,
  onChange,
}: RoleSelectorProps) {
  return (
    <RoleSelectorContainer>
      <RoleButton
        type="button"
        $isActive={value === "motorista"}
        onClick={() => onChange("motorista")}
        aria-pressed={value === "motorista"}
      >
        MOTORISTA
      </RoleButton>

      <RoleButton
        type="button"
        $isActive={value === "despachante"}
        onClick={() => onChange("despachante")}
        aria-pressed={value === "despachante"}
      >
        DESPACHANTE
      </RoleButton>
    </RoleSelectorContainer>
  );
}