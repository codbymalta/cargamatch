import { logoutSession } from "./authApi";

describe("authApi", () => {
    afterEach(() => {
        jest.restoreAllMocks();
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa se o logout usa o cliente comum e aceita a resposta HTTP sem corpo.
    it("ends the server session", async () => {
        const fetchMock = jest.fn().mockResolvedValue({
            ok: true,
            json: () => Promise.reject(new Error("No content")),
        } as Response);
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        await expect(logoutSession()).resolves.toBeUndefined();
        expect(fetchMock).toHaveBeenCalledWith(
            "http://localhost:3333/auth/logout",
            expect.objectContaining({ method: "POST", credentials: "include" }),
        );
    });

    it("rejects when the server cannot end the session", async () => {
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: jest.fn().mockResolvedValue({
                ok: false,
                status: 500,
                json: async () => ({ message: "Erro interno do servidor." }),
            } as Response),
        });

        await expect(logoutSession()).rejects.toThrow("Erro interno do servidor.");
    });
});
