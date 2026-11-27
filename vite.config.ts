import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Repo name must match: game.Treads-v2
  base: "/game.Treads-v2/",
});
