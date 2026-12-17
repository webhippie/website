import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://webhippie.de",
  build: { format: "directory", inlineStylesheets: "never" },

  vite: {
    plugins: [tailwindcss()],
  },
});
