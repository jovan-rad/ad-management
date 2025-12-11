import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default ({ mode }) => {
    // check if development
    const isDevelopment = mode === "development";

    return defineConfig({
        server: {
            port: 3000,
        },
        build: {
            outDir: "./../public/app",
        },
        base: isDevelopment ? "/" : "/app/",
        plugins: [vue()],
    });
};
