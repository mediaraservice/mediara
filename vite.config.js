import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  root: "src",
  // Relative base so the build works on GitHub Pages sub-path (/mediara/)
  base: "./",
  plugins: [
    tailwindcss(),
    // Classic (non-module) scripts, AJAX partials and runtime-loaded media
    // are not bundled by Vite, so copy them to dist as-is.
    viteStaticCopy({
      // Directory structure is preserved (e.g. assets/js -> dist/assets/js)
      targets: [
        {
          src: [
            "assets/js",
            "assets/vendor",
            "assets/ajax",
            "assets/images",
            "assets/video",
          ],
          dest: ".",
        },
      ],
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
