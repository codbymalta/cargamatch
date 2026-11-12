import { fireEvent, render, screen, waitFor } from "@/src/test-utils";
import { HeroSection } from "./HeroSection";

describe("HeroSection", () => {
    afterEach(() => {
        Reflect.deleteProperty(global, "fetch");
    });

    // Testa se a disponibilidade real da API é apresentada como rede operacional.
    it("shows the online status after a successful health check", async () => {
        const fetchMock = jest.fn().mockResolvedValue({ ok: true } as Response);
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        render(<HeroSection />);

        await waitFor(() => {
            expect(screen.getByText("REDE OPERACIONAL")).toBeInTheDocument();
        });

        expect(fetchMock).toHaveBeenCalledWith(
            "http://localhost:3333/health",
            { cache: "no-store" },
        );
        expect(screen.getByRole("button", { name: "ATUALIZAR STATUS" })).toBeEnabled();
    });

    // Testa se uma indisponibilidade é comunicada e pode ser verificada novamente.
    it("shows maintenance status and retries the health check", async () => {
        const fetchMock = jest
            .fn()
            .mockResolvedValueOnce({ ok: false } as Response)
            .mockResolvedValueOnce({ ok: true } as Response);
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: fetchMock,
        });

        render(<HeroSection />);

        await waitFor(() => {
            expect(screen.getByText("SISTEMA EM MANUTENÇÃO")).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole("button", { name: "ATUALIZAR STATUS" }));

        await waitFor(() => {
            expect(screen.getByText("REDE OPERACIONAL")).toBeInTheDocument();
        });

        expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    // Testa se a ação de login permanece disponível na seção inicial.
    it("calls the login callback when the login button is clicked", () => {
        const onLoginClick = jest.fn();
        Object.defineProperty(global, "fetch", {
            configurable: true,
            writable: true,
            value: jest.fn().mockResolvedValue({ ok: true } as Response),
        });

        render(<HeroSection onLoginClick={onLoginClick} />);

        fireEvent.click(screen.getByRole("button", { name: /login/i }));

        expect(onLoginClick).toHaveBeenCalledTimes(1);
    });
});
