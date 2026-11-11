import { ApiError, apiClient } from "./apiClient";

describe("apiClient", () => {
    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa a requisição autenticada com corpo JSON e a leitura da resposta.
    it("sends JSON requests with session credentials", async () => {
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ id: 10 }),
        } as Response);
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        await expect(
            apiClient<{ id: number }>("/freights", {
                method: "POST",
                body: JSON.stringify({ origin: "Rio Grande" }),
            }),
        ).resolves.toEqual({ id: 10 });

        const [, options] = fetchMock.mock.calls[0] as [string, RequestInit];
        expect(fetchMock).toHaveBeenCalledWith(
            "http://localhost:3333/freights",
            expect.objectContaining({ credentials: "include", method: "POST" }),
        );
        expect(new Headers(options.headers).get("Content-Type")).toBe("application/json");
    });

    it("returns the API message for an HTTP error", async () => {
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: jest.fn().mockResolvedValue({
                ok: false,
                status: 409,
                json: async () => ({ message: "Frete indisponível" }),
            } as Response),
        });

        await expect(apiClient("/freights/10")).rejects.toEqual(
            new ApiError("Frete indisponível", 409),
        );
    });

    it("uses a safe message when the error response has no JSON", async () => {
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: jest.fn().mockResolvedValue({
                ok: false,
                status: 502,
                json: () => Promise.reject(new Error("Empty response")),
            } as Response),
        });

        await expect(apiClient("/health")).rejects.toEqual(
            new ApiError("Não foi possível concluir a operação.", 502),
        );
    });

    it("preserves network failures for the calling screen", async () => {
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: jest.fn().mockRejectedValue(new Error("Network unavailable")),
        });

        await expect(apiClient("/health")).rejects.toThrow("Network unavailable");
    });
});
