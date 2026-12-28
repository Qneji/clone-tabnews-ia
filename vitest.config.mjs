import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: "./tests/global-setup.mjs",
    hookTimeout: 60000,
    testTimeout: 30000,
  },
});
