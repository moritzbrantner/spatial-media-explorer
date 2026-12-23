import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const backendUrl = loadEnv(mode, ".", "BACKEND_").BACKEND_URL ?? "http://127.0.0.1:1420";
  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: {
        "/api": backendUrl,
        "/media": backendUrl,
      },
    },
  };
});
