import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "root/src",
  base: "/",
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
