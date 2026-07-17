import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes assets load with relative paths,
// so the build works on GitHub Pages (username.github.io/<repo>/)
// without hardcoding the repository name.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:4000" }
  }
});
