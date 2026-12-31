import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: "./tests/global-setup.mjs",
    setupFiles: ["./tests/setup-env.mjs"],
    hookTimeout: 60000,
    testTimeout: 30000,
  },
});
