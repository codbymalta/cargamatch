import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/roboto-mono/400.css";
import "@fontsource/roboto-mono/600.css";
import "@fontsource/roboto-mono/700.css";
import "@fontsource/material-icons";
import "@fontsource/material-symbols-outlined";
import { ToastProvider } from "@/src/components/ToastProvider/ToastProvider";
import AppThemeProvider from "@/src/integrations/theme.integration";
import StyledComponentsRegistry from "@/src/integrations/styled-components.registry";
import "./globals.css";

export const metadata: Metadata = {
  title: "CargaMatch",
  description: "Sistema de gerenciamento de fretes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>
          <AppThemeProvider>
            {children}
            <ToastProvider />
          </AppThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
