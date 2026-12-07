# Small Space Sorted — staging site

Home organization for small spaces, for US renters and small-home owners.
Pinterest + Google SEO, text only, no YouTube. No affiliate links yet — we are
not in Amazon Associates or any other affiliate program (see
`src/pages/disclosure.astro`).

**Status (7 Dec 2026): staging only. Nothing is deployed live, no domain is
bought.** The planned domain is `smallspacesorted.site` (verified available
via RDAP on 7 Dec 2026; `.com` is taken). It is set as the canonical `site`
in `astro.config.mjs` so that when the domain is bought, pointing DNS at the
host is the only change needed.

## Stack

- **Astro 7.4** + MDX, static output, Content Collections (glob loader) + Zod
  frontmatter validation — a bad article fails the build, it doesn't ship.
- **Theme:** custom, in the locked brand palette — warm white `#FDFBF7`,
  charcoal `#232323`, sage `#6B7F5E`; Archivo headings, Inter body.
  (Inspired by AstroPaper's structure; the theme itself is hand-built for
  this site, not a stock AstroPaper install.)
- **JavaScript:** 0 JS by default on every page except the Bin-Fit
  Calculator, which is one small inline vanilla-JS island. No frameworks,
  no tracking, no cookies.
- **Images:** real photography only (`public/images/`), resized to max
  1200px wide. No AI-generated images on the site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/ (12 pages)
npm run preview    # serve the built site locally
```

## Pages (12 built)

| Page | URL |
| --- | --- |
| Homepage | `/` |
| Room hubs (6) | `/closet/`, `/pantry-kitchen/`, `/laundry/`, `/bathroom/`, `/entryway/`, `/small-bedroom/` |
| Tools hub | `/tools/` |
| Bin-Fit Calculator | `/tools/bin-fit-calculator/` |
| Start Here | `/start-here/` |
| Affiliate disclosure | `/disclosure/` |
| First full article (2,515 words) | `/laundry/small-laundry-room-organization/` |

Plus `sitemap-index.xml` and `robots.txt` (generated / static).

## Adding an article — one file

1. Copy a draft from `src/content/articles/` (9 are scaffolded with
   frontmatter + outline, `draft: true`) or create a new `.mdx` there, e.g.
   `src/content/articles/laundry/best-laundry-hampers-small-spaces.mdx`.
2. Frontmatter: `title`, `description`, `hub` (one of the 6 rooms),
   `type` (`guide` / `comparison` / `roundup`), `pubDate`, `draft: false`.
3. Use the shared components: `Disclosure` (already on every article page),
   `TLDR`, `ComparisonTable`, `FAQ` (emits FAQPage schema).
4. `npm run build` — the page is generated at `/<hub>/<slug>/` and appears
   automatically on the homepage (if featured) and its room hub. Drafts
   never build, and are listed on their hub as "Coming next" without a link.

Rules for every article: plain product names, **no affiliate links, no
invented prices, no fake testing claims, no fake review stars**. Say what
was tested and what wasn't.

## Bin-Fit Calculator

`src/components/BinFitCalculator.astro` — vanilla JS only. Inputs (inches):
shelf width / depth / clear height, bin width / depth / height. It tries both
bin orientations, assumes 0.5" finger clearance on top and 0.25" between
bins, and returns: how many bins fit, layout (across × deep × stacked),
a one-layer diagram, waste % of shelf footprint, leftover width/height,
and warnings for two-deep rows and stacking. Verified by hand:
24×12×12 shelf + 11×11×9 bin → 2 bins, 16% waste; 36×14×24 shelf +
same bin → 6 bins (3 × 1 × 2), 28% waste.

## Deploy

### Cloudflare Pages — $0 launch (recommended first)

1. Push this folder to a Git repo.
2. Cloudflare Dashboard → Pages → Create → connect the repo.
3. Build command `npm run build`, output directory `dist`. No adapter,
   no environment variables.
4. When `smallspacesorted.site` is bought, add it as a Custom Domain in
   Pages and update DNS as Cloudflare instructs.

### Vercel — Pro ($20/mo) is the approved upgrade

**Do not use Vercel Hobby for this site: Hobby is non-commercial only and
an affiliate site needs Pro.** `vercel.json` in this repo sets the Astro
framework, build command `npm run build`, output `dist`.

1. Push to a Git repo, import it in Vercel, or run `vercel` from this folder.
2. Use a **Pro** plan ($20/mo) before the site carries affiliate links.
3. Add `smallspacesorted.site` as a domain in the Vercel project when bought.

The same Astro codebase deploys to either host with no code changes.

## Quality checks run (7 Dec 2026)

- `npm run build` passes cleanly — 12 pages.
- Link check over `dist/`: no broken internal links or missing images
  (article links to draft articles were fixed to link to their hub instead).
- Headless-Chromium check (system Chromium, styled test copy): no
  horizontal overflow at 320 / 390 / 768 / 1440px on homepage, hub,
  article, calculator, tools and Start Here pages; no console/page errors
  except Google Fonts failing to load inside this sandbox (falls back to
  system fonts; loads normally on real hosting). Buttons, inputs and nav
  links are ≥44px; the only smaller tap targets are inline text links,
  which are exempt from the 44px rule.
- Calculator verified in the browser with two cases (see above).
