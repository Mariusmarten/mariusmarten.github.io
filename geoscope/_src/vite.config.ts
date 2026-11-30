import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ command }) => ({
  base: "./",
  // Build straight into the parent folder (the site's /geoscope/). In dev, serve its
  // assets (paper/, gen/, *.svg) so nothing has to be duplicated here.
  publicDir: command === "build" ? false : "..",
  build: { outDir: "..", emptyOutDir: false },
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
