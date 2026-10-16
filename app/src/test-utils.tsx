import {
    render as testingLibraryRender,
    type RenderOptions,
} from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import AppThemeProvider from "@/src/integrations/theme.integration";

function TestProviders({ children }: { children: ReactNode }) {
    return <AppThemeProvider>{children}</AppThemeProvider>;
}

function render(
    ui: ReactElement,
    options?: Omit<RenderOptions, "wrapper">,
) {
    return testingLibraryRender(ui, {
        wrapper: TestProviders,
        ...options,
    });
}

export * from "@testing-library/react";
export { render };
