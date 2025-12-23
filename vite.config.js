import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8090",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""), // /api 로 base를 둬서 호출하기 위해
      },
    },
  },
  resolve: {
    alias: {
      "@": "/src",
      "@api": "/src/api",
      "@components": "/src/components",
      "@hooks": "/src/hooks",
      "@pages": "/src/pages",
      "@layouts": "/src/layouts",
      "@query": "/src/query",
    },
  },
});
