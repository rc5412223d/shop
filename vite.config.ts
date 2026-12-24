import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The Shop project is published at the root of its custom domain.
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 5173, host: "0.0.0.0" },
});
