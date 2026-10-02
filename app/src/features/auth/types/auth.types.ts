export type UserRole = "motorista" | "despachante";

export interface LoginResponse {
    message: string;
    token: string;
    role: UserRole;
}