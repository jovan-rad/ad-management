import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
        environment: "jsdom",
        include: ["src/views/**/*.test.ts", "src/__tests__/App.test.ts"],
    coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"],
            include: [
                "src/views/**/*",
                "src/__tests__/App.test.ts",
                "src/App.vue",
            ],
            exclude: ["**/*.test.ts"],
  },
    },
});
