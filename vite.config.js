import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  root: "src",
  // Relative base so the build works on GitHub Pages sub-path (/mediara/)
  base: "./",
  plugins: [
    tailwindcss(),
    // React is only used for the package dialog island (src/assets/react)
    react(),
    // Classic (non-module) scripts are not bundled by Vite, so copy them
    // to dist as-is (structure preserved, e.g. assets/js -> dist/assets/js).
    viteStaticCopy({
      targets: [{ src: ["assets/js", "assets/vendor"], dest: "." }],
    }),
  ],
  server: {
    open: true,
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
