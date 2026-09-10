import type { UserRole } from "../../types/auth.types";

export interface RoleSelectorProps {
  variant: "login" | "register";
  value: UserRole;
  onChange: (role: UserRole) => void;
}
