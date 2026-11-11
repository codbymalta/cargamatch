import { fireEvent, render, screen } from "@/src/test-utils";
import { DispatcherNetwork } from "./DispatcherNetwork";

jest.mock("@/src/components/AppHeader", () => ({
    __esModule: true,
    default: ({ navigation, primaryAction }: { navigation: { label: string; onClick: () => void }[]; primaryAction: { label: string; onClick: () => void } }) => (
        <>
            <button onClick={navigation[0].onClick}>{navigation[0].label}</button>
            <button onClick={primaryAction.onClick}>{primaryAction.label}</button>
        </>
    ),
}));

jest.mock("@/src/components/HeroSection", () => ({
    __esModule: true,
    default: ({ onLoginClick }: { onLoginClick: () => void }) => (
        <button onClick={onLoginClick}>LOGIN</button>
    ),
}));

jest.mock("@/src/components/SiteFooter", () => ({
    __esModule: true,
    default: () => <footer>RODAPÉ</footer>,
}));

describe("DispatcherNetwork", () => {
    // Testa as ações de navegação expostas na página inicial do despachante.
    it("renders navigation actions and calls their callbacks", () => {
        const onTerminalClick = jest.fn();
        const onRegisterClick = jest.fn();
        const onLoginClick = jest.fn();

        render(
            <DispatcherNetwork
                onTerminalClick={onTerminalClick}
                onRegisterClick={onRegisterClick}
                onLoginClick={onLoginClick}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "TERMINAL" }));
        fireEvent.click(screen.getByRole("button", { name: "REGISTRAR" }));
        fireEvent.click(screen.getByRole("button", { name: "LOGIN" }));

        expect(onTerminalClick).toHaveBeenCalledTimes(1);
        expect(onRegisterClick).toHaveBeenCalledTimes(1);
        expect(onLoginClick).toHaveBeenCalledTimes(1);
    });
});
