"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          background: "#0D2035",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          color: "#FFFFFF",
          fontFamily: "Manrope, sans-serif",
        },
        success: {
          iconTheme: {
            primary: "#00C853",
            secondary: "#0D2035",
          },
        },
        error: {
          iconTheme: {
            primary: "#D32F2F",
            secondary: "#0D2035",
          },
        },
      }}
    />
  );
}
