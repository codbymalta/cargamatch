"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";

export const theme = {
  colors: {
    brand: {
      primary: "#F57C00",
      secondary: "#1C3D5A",
    },
    background: {
      primary: "#081728",
      secondary: "#1C3D5A",
      tertiary: "#243B55",
      card: "#0D2035",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#B0BEC5",
    },
    status: {
      online: "#00C853",
      warning: "#FFB300",
      error: "#D32F2F",
    },
    border: {
      subtle: "rgba(255, 255, 255, 0.08)",
    },
  },
  spacing: {
    xs: "4px",
    s: "8px",
    m: "13px",
    l: "24px",
    xl: "32px",
    xxl: "40px",
  },
  typography: {
    fontFamily: {
      primary: "Manrope, sans-serif",
      secondary: "Roboto Mono, monospace",
    },
    fontSize: {
      xxxs: "4px",
      xxs: "10px",
      xs: "12px",
      s: "14px",
      m: "16px",
      l: "18px",
      xl: "22px",
      xxl: "42px",
      xxxl: "64px",
    },
    fontWeight: {
      regular: 400,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    letterSpacing: {
      tight: "-0.02em",
      normal: "0em",
      wide: "0.08em",
      wider: "0.16em",
    },
    lineHeight: {
      small: "120%",
      medium: "140%",
    },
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
