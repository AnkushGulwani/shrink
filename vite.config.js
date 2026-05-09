import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // vite.config.js — for production
    proxy: {
      "/api": {
        target: "https://shrink-backend.onrender.com",
        changeOrigin: true,
      },
    },
  },
});
