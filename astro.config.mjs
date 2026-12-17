// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://johnsbarden.com",
  trailingSlash: "never",
  build: { format: "file" },
});
