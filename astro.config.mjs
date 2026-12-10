// @ts-check
import { defineConfig } from "astro/config";
import relativeUrls, { cspIntegration } from "./src/lib/relative-urls.mjs";

export default defineConfig({
  site: "https://www.agence-confluence.com",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  // Le HTML est généré tel qu'écrit (pas de compression), pour rester lisible.
  compressHTML: false,
  integrations: [relativeUrls(), cspIntegration()],
});
