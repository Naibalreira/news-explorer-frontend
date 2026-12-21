import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O site é publicado no GitHub Pages, dentro de /news-explorer-frontend/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === "build" || isPreview ? "/news-explorer-frontend/" : "/",
  server: {
    port: 3000,
  },
}));
