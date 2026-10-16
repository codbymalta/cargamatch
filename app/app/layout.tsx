import type { Metadata } from "next";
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
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
        />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
      </head>

      <body>
        <StyledComponentsRegistry>
          <AppThemeProvider>
            {children}
          </AppThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
