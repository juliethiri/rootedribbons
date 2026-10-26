# RootedRibbons

Next.js 16 App Router, React, strict TypeScript, Tailwind v4, and npm.

## Documentation

- [AGENTS.md](AGENTS.md): development instructions and public-copy rules.
- This README: running, editing, and deploying the website.

## Run and verify

Use Node.js 22 or 24 LTS. No environment variables are required.

```sh
npm ci
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e     # run after building
```

If Chromium is not installed, run `npx playwright install chromium` once.
`npm start` serves the production build.

## Content and routes

Main pages: Home, Our why & mission, Our work, Get involved, Stories,
and Privacy. Contact opens in a shared modal. Home introduces the purpose, everyday essentials, locally hosted pop-ups, and ways to help.
Our why & mission (`/our-why`) owns the detailed mission, vision, evidence,
and a short account of the idea's roots. Our work explains the essentials
selection, community pop-up approach, and values behind the support.
Get involved offers volunteering, partnerships, supplies, and pop-up hosting
at `#host-pop-up`. The essentials section is at `/our-work#essentials`.
The former About page is removed. Home's `#about` section is a brief introduction
linking to the dedicated Our why & mission page.
Programme content is contained in Our work and Get involved. The former nested
programme URLs are removed and return 404. Stories are generated from
`src/lib/content.ts`; unknown story slugs return 404. Metadata,
sitemap, and robots are generated in `src/app/`.

The three journal articles have distinct research, safer-sleep, and community-care
roles. Sources are linked within the relevant sections, review dates are displayed
separately from publication dates, and reading times are calculated from the text.
The community article now explains hosted pop-ups at
`/stories/bringing-essentials-closer`.

Explanatory sections do not need a link by default. Keep meaningful pack-content
and contribution anchors, one main action in each closing invitation, and the
research citations. Story cards have one descriptive link with a full-card click
target, rather than duplicate title and “Read the story” links.

Retired URLs return 404. No legacy URL redirects are configured.

### Search and social metadata

`src/lib/seo.ts` owns the main-page titles, descriptions, canonical paths, and
structured data. Pages use this registry for their metadata and JSON-LD; stories
use their editorial titles and excerpts. Organization and WebSite markup live in
the root layout, with WebPage, breadcrumb, and Article markup on relevant pages.
Only recorded publication dates are emitted, with no inferred founding dates,
registration claims, or fabricated modification dates.

The sitemap uses the same page registry and published story routes. Public content
is crawlable; the brand-review page and provenance files have `X-Robots-Tag:
noindex, follow` headers. Missing pages return 404 and noindex metadata. Social
previews use `/opengraph-image`, with matching Open Graph and Twitter image text.
External website links use `ExternalLink` for a new-tab indicator and accessible
announcement. After deployment, verify the live canonical hostname and submit
`https://rootedribbons.com/sitemap.xml` in the site's Google Search Console account.

Contact buttons open a shared modal and reveal the email address in the same
click, with copy and mailto actions. The modal supports Escape, backdrop dismissal,
keyboard focus containment, and return focus. No full email address appears in
initial HTML. The retired `/contact` route returns 404 without a redirect and is
excluded from the sitemap. Current illustration placements are recorded in
`public/licenses/photography-sources.md`. There is no
contact-delivery backend, payment integration, newsletter, analytics, or CMS.

## Photos

Website-ready images live directly in:

```text
public/media/  Nigerian family photography and recovered Nigerian-themed illustrations
```

Assignments live in `src/lib/media.ts`; individual story images are
set in `src/lib/content.ts`. A file is not displayed automatically when added.
Use `/media/filename.jpg` as its source and supply its actual width,
height, accurate alt text, factual caption, photographer credit, source link,
and licence link for documentary photographs. Illustrations use `kind: 'illustration'`
and must not be assigned invented documentary credits or beneficiary claims.

`MediaFrame` uses responsive Next.js images with adjacent attribution and the
photograph's full aspect ratio. Check desktop and mobile layouts when replacing
images. Portraits have a restrained maximum width. The current website uses
still images; no video player is connected.
Files under `public/` become publicly accessible when deployed.

All documentary photographs show people and settings verified as Nigerian.
Choose warm, appealing images of pregnancy, babies, family life, and everyday care.
The `/our-why` hero focuses on a baby; Home and Our work use recovered existing
Nigerian-themed AI illustrations. Our work's images illustrate the proposed
essentials, packing, and community approach, rather than documenting activities.
Each editorial image has one public placement across the entire site. Story
previews, related-story cards, shared calls to action, and the brand-review board
are text-led or use brand graphics, so they do not repeat editorial images.

Source records and reuse terms:
- `public/licenses/nigeria-photos.json`: seven Nigerian photographs, original
  Wikimedia Commons metadata/revisions, authors, licences, and local file hashes.
- `public/licenses/nigeria-additional-photos.json`: six further Nigerian photographs,
  source metadata, country evidence, licences, output dimensions, and local hashes.
- `public/licenses/nigeria-pregnancy-baby-photos.json`: four pregnancy and baby
  additions with source metadata, country evidence, licences, dimensions, and hashes.
- `public/licenses/illustrations.json`: recovered and user-supplied Nigerian-themed
  illustrations, origins, dimensions, hashes, and crops. Retired records, including
  the former baby crop, are retained with zero placements.
- `public/licenses/photography-sources.md`: placement register, Nigerian photograph
  context, and WHO, UNICEF, and UNFPA reuse-term review.

The photography review is the owning placement register and identifies which
previously researched photographs have been retired. Avoid adult-only stand-ins,
unappealing snapshots, clinical scenes, and suffering-led visual storytelling.

Documentary images illustrate family care and must not be presented as RootedRibbons
distributions, beneficiaries, volunteers, or achieved impact.

## Design and icons

Manrope headings/body and restrained Literata wordmark/caption accents are
self-hosted with `next/font/google`. Forest green and ivory lead, supported by
sage, warm sand, and occasional muted blush details. These support a mission-led flow inspired by RadiatingHope, charity: water,
and Cuppy Foundation. Design tokens and responsive styles are in
`src/app/globals.css`.

### Logo files

The approved identity is forest `#203e35` and ivory `#faf8f1`, with the solid-leaf
05C symbol and T01 bold Rooted / italic Ribbons. The website header and footer
use the outlined SVG through `src/components/brand.tsx`; metadata points to the
matching favicon and Apple-touch icon. The review board remains at
`/logo-refinements.html`.

Ready-to-use files live in `public/brand/`:

| File stem | SVG | Transparent PNG |
| --- | --- | --- |
| `rooted-ribbons-green` | Primary two-line wordmark and symbol | 2400px wide, 300 ppi |
| `rooted-ribbons-horizontal-green` | Single-line wordmark and symbol | 3200px wide, 300 ppi |
| `rooted-ribbons-mark-green` | Symbol alone | 1024 × 1024, 300 ppi |

Each has an `ivory` counterpart for dark backgrounds. `favicon.svg`,
`favicon-32.png`, `apple-touch-icon.png` (180px), and `avatar.png` (512px)
complete the set. SVG lettering is converted to paths, with no font files or
external resources embedded. Preserve the aspect ratio when placing a logo.

Regeneration is a manual design task, not part of the website build:

```sh
python3 -m pip install fonttools
npm run brand
# Or use a directory containing licensed Georgia Bold.ttf / Georgia Italic.ttf:
python3 scripts/generate-brand.py --font-dir "/path/to/fonts"
```

The generator uses macOS's Georgia installation by default and `sharp` from the
installed Next.js dependency tree. Fonts are read locally to create outlines;
font files are not distributed. Commit the generated assets with a logo change.

### Research and statistics

`src/lib/evidence.ts` owns the source links, observation years, denominators,
and review date. `src/components/our-why.tsx` presents them on `/our-why`.
The national estimates were checked against the World Bank API for
`SH.STA.MMRT` (2023) and `SH.DYN.NMRT` (2024), using the UN estimation groups'
data. WHO guidance supports the newborn-care and maternal-support text.
When updating a statistic, check its country, year, unit, and estimate status
together, and update the review date. Keep national need separate from
RootedRibbons' own results.

The origin note distinguishes an early interest in community support for
children from the maternal/newborn focus sharpened by motherhood in 2025.
It does not assign a founding year to the earlier idea. The private planning
documents used for context are not website assets.

Phosphor **Light** icons are inline SVGs in `src/components/ui/icon.tsx`, using
original paths/viewBox, `currentColor`, and a 24px default. Internal links and CTAs
have no decorative arrows; functional back/disclosure/action icons remain.

Copyright (c) 2023 Phosphor Icons, MIT. The full required notice is distributed
at [public/licenses/phosphor-icons.txt](public/licenses/phosphor-icons.txt).

## Deployment

Pushes to `main` in `git@github.com:juliethiri/rootedribbons.git` deploy through
the existing connected Vercel project. Root Directory is the repository root;
`vercel.json` specifies Next.js, `npm ci`, `npm run build`, and `.next` output.
The primary domain is **https://rootedribbons.com**, set in `src/lib/site.ts`.
Verify the Vercel deployment and live domain after pushing; a successful local
build or Git push alone does not verify deployment.
