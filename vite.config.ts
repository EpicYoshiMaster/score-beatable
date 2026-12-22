import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()],
  base: '/score-beatable/',
  resolve: {
    tsconfigPaths: true,
  },
});
