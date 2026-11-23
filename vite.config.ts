import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // three.js lives in its own lazy chunk (see App.tsx) and is expected to be large.
    chunkSizeWarningLimit: 1000,
  },
});
