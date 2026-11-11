import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./test/setup.ts"],
    include: ["test/integration/**/*.test.ts"],
    testTimeout: 15_000,
  },
});
