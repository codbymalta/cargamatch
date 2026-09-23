import type { Metadata } from "next";
import { Manrope, Roboto_Mono } from "next/font/google";
import AppThemeProvider from "@/src/integrations/theme.integration";
import StyledComponentsRegistry from "@/src/integrations/styled-components.registry";
import "./globals.css";

const manropeSans = Manrope({
  variable: "--font-primary",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-secondary",
  subsets: ["latin"],
});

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
    <html
      lang="pt-BR"
      className={`${manropeSans.variable} ${robotoMono.variable}`}
    >
      <head>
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