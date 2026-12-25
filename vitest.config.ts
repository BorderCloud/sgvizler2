// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        include: ['tests/unit/**/*.spec.ts'],
        setupFiles: ["./tests/unit/setup.ts"],
    },
});
