import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ command }) => ({
  base: "./",
  // Build straight into the website's /geoscope/ folder. In dev, serve its
  // assets (paper/, gen/, *.svg) so nothing has to be duplicated here.
  publicDir: command === "build" ? false : "../geoscope",
  build: { outDir: "../geoscope", emptyOutDir: false },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
}));
