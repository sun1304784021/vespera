import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Project site URL: https://sun1304784021.github.io/vespera/
  base: "/vespera/",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
  },
});
