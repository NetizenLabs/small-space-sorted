import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Canonical domain — planned, NOT bought yet (Dec 2026, no card).
// Build works fully on staging / localhost; when the domain is bought,
// point DNS at the host and this site value is already correct.
export default defineConfig({
  site: "https://smallspacesorted.site",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
