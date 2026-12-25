import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mystudyspace.org",
  trailingSlash: "always",
  build: { format: "directory" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  // Keep every script in its own file so the security policy can stay strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
