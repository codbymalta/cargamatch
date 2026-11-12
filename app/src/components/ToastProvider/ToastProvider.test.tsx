import { render } from "@/src/test-utils";
import { ToastProvider } from "./ToastProvider";

const toaster = jest.fn((props: unknown) => {
    void props;
    return null;
});

jest.mock("react-hot-toast", () => ({ Toaster: (props: unknown) => toaster(props) }));

describe("ToastProvider", () => {
    // Testa a configuração global das notificações exibidas pela aplicação.
    it("renders notifications at the top center", () => {
        render(<ToastProvider />);

        expect(toaster).toHaveBeenCalledWith(
            expect.objectContaining({ position: "top-center" }),
        );
    });
});
