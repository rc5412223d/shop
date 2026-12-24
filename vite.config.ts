import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repository under /shop/.
// Local development and other hosts use the domain root.
const base = process.env.GITHUB_ACTIONS === "true" ? "/shop/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: { port: 5173, host: "0.0.0.0" },
});
