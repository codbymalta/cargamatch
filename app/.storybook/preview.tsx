import type { Preview } from "@storybook/nextjs";
import AppThemeProvider from "../src/integrations/theme.integration";
import "../app/globals.css";

const preview: Preview = {
    decorators: [
        (Story) => (
            <AppThemeProvider>
                <Story />
            </AppThemeProvider>
        ),
    ],

    parameters: {
        layout: "padded",

        nextjs: {
            appDirectory: true,
        },

        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;