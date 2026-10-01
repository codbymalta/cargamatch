import type { UserRole } from "../../pages/LoginPage/LoginPage.types";

export interface RoleSelectorProps {
  variant: "login" | "register";
  value: UserRole;
  onChange: (role: UserRole) => void;
}
