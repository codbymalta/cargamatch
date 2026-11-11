import type { SessionResponse } from "../types/auth.types";
import { apiClient } from "@/src/services/apiClient";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export function getSession() {
    return apiClient<SessionResponse>("/auth/session");
}

export async function logoutSession(): Promise<void> {
    if (!apiUrl) throw new Error("A URL da API não está configurada.");

    await apiClient<void>("/auth/logout", { method: "POST" });
}
