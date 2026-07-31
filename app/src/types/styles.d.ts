import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;

      background: {
        primary: string;
        secondary: string;
        tertiary: string;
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
    };
  }
}