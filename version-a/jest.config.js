/** @type {import('jest').Config} */
module.exports = {
  // Pure logic lives in plain TS modules — a node environment is all we need.
  testEnvironment: "node",
  // Resolve the "@/..." path alias the same way Next/TypeScript does.
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  // Fast TS/JSX transform via SWC (same compiler Next uses).
  transform: {
    "^.+\\.(t|j)sx?$": ["@swc/jest"],
  },
  // Los tests viven en test/, espejando la estructura de src/.
  testMatch: ["<rootDir>/test/**/*.test.ts"],
};
