import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Canonical domain — bought 7 Dec 2026 via Hostinger, live at
// https://www.smallspacesorted.site/ (Vercel redirects apex to www,
// so www is canonical and must match the sitemap).
export default defineConfig({
  site: "https://www.smallspacesorted.site",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
