export type UserRole = "motorista" | "despachante";

export interface LoginResponse {
    message: string;
    role: UserRole;
}

export interface SessionResponse {
    role: UserRole;
}
