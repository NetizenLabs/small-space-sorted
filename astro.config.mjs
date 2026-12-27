import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Canonical domain — bought 7 Dec 2026 via Hostinger, live at
// https://smallspacesorted.site/ (Vercel serves the apex domain
// and redirects www to apex, so apex is canonical and must match
// the sitemap; Ahrefs 27 Dec 2026 flagged all 51 www sitemap URLs
// as redirects when this pointed at www).
export default defineConfig({
  site: "https://smallspacesorted.site",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
