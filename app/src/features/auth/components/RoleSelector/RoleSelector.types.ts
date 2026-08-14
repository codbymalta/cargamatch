import type { UserRole } from "../../pages/LoginPage/LoginPage.types";

export interface RoleSelectorProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}