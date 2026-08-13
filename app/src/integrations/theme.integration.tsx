"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";

const theme = {
  colors: {
    primary: "#f57c00",
    background: "#081728",
    textPrimary: "#ffffff",
    textSecondary: "#b0bec5",
  },
};

interface AppThemeProviderProps {
  children: ReactNode;
}

export default function AppThemeProvider({
  children,
}: AppThemeProviderProps) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}