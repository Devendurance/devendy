import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "node:fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Serves the static HTML written by scripts/prerender.mjs for each route during `vite preview`,
// so local preview and Playwright exercise the same HTML the CDN serves.
const prerenderedRoutes = (): Plugin => ({
  name: "prerendered-routes-preview",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = (req.url ?? "/").split("?")[0];
      if (url === "/" || url.startsWith("/assets/") || path.extname(url)) return next();
      const candidate = path.join(server.config.root, server.config.build.outDir, url.replace(/\/$/, ""), "index.html");
      if (fs.existsSync(candidate)) {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fs.readFileSync(candidate));
        return;
      }
      next();
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderedRoutes()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
