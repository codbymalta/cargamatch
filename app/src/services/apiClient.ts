const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

export async function apiClient<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    if (!API_URL) {
        throw new Error("A URL da API não está configurada.");
    }

    const headers = new Headers(options.headers);

    if (options.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
        credentials: "include",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            data && typeof data === "object" && "message" in data && typeof data.message === "string"
                ? data.message
                : "Não foi possível concluir a operação.";

        throw new ApiError(message, response.status);
    }

    return data as T;
}
