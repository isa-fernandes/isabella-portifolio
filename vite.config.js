import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Update "base" to match how this repo will be published on GitHub Pages:
// - Project page (https://<user>.github.io/<repo-name>/)  -> base: "/<repo-name>/"
// - User/organization page (https://<user>.github.io/)     -> base: "/"
export default defineConfig({
  plugins: [react()],
  base: "/isabella-portifolio/",
});
