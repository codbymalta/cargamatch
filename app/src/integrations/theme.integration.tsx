"use client";

import { DefaultTheme } from "styled-components";
import { ReactNode } from "react";

const theme: DefaultTheme= {
  colors: {
    primary: "#F57C00",
    secondary: "#1C3D5A",

    background: {
      primary: "#081728",
      secondary: "#1C3D5A",
      tertiary: "#243B55",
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
  },
};

interface ThemeProps {
  children: ReactNode;
}

export default function AppThemeProvider({ children }: ThemeProps) {
  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
}