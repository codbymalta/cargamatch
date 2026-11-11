import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
    dir: "./",
});

const customJestConfig: Config = {
    testEnvironment: "jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
    },
    collectCoverageFrom: [
        "<rootDir>/src/**/*.{ts,tsx}",
        "!<rootDir>/src/**/*.d.ts",
        "!<rootDir>/src/**/*.test.{ts,tsx}",
        "!<rootDir>/src/**/*.stories.{ts,tsx}",
        "!<rootDir>/src/**/*.styles.ts",
        "!<rootDir>/src/**/*.types.ts",
        "!<rootDir>/src/**/*.data.ts",
    ],
    coverageThreshold: {
        global: {
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
};

export default createJestConfig(customJestConfig);
