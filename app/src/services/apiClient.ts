const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getToken() {
    if (typeof window === "undefined") {
        return null;
    }

    return sessionStorage.getItem("cargamatch_token");
}

export async function apiClient<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    if (!API_URL) {
        throw new Error("A URL da API não está configurada.");
    }

    const headers = new Headers(options.headers);
    const token = getToken();

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    if (options.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Não foi possível concluir a operação.");
    }

    return data as T;
}