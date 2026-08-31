import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      brand: {
        primary: string;
        secondary: string;
      };
      background: {
        primary: string;
        secondary: string;
        tertiary: string;
        card: string;
      };

      text: {
        primary: string;
        secondary: string;
      };

      status: {
        online: string;
        warning: string;
        error: string;
      };

      border: {
        subtle: string;
      };
    };

    spacing: {
      xs: string;
      s: string;
      m: string;
      l: string;
      xl: string;
      xxl: string;
    };


    typography: {

      fontFamily: {
        primary: string;
        secondary: string;
      };

      fontSize: {
        xxxs: string;
        xxs: string;
        xs: string;
        s: string;
        m: string;
        l: string;
        xl: string;
        xxl: string;
        xxxl: string;
      };
      fontWeight: {
        regular: number;
        semibold: number;
        bold: number;
        extrabold: number;
      };
      letterSpacing: {
        tight: string;
        normal: string;
        wide: string;
        wider: string;
      };
      lineHeight: {
        small: string;
        medium: string;
      };
    };
  }
}