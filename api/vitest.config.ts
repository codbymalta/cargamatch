import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./test/setup.ts"],
    exclude: [...configDefaults.exclude, "test/integration/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
      include: ["src/**/*.ts"],
      exclude: ["src/database/**", "src/generated/**", "src/types/**", "src/server.ts"],
      thresholds: {
        global: {
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
    },
  },
});
