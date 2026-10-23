# RootedRibbons — nurturing first steps

A multi-page community-initiative website built with **Next.js 16.4.2 App Router, React, TypeScript, Tailwind CSS v4, and npm**. Server Components are the default. Newsreader and Inter are self-hosted via `next/font/google`.

The design retains the original forest green, ivory, dusty pink, ribbon mark, tote, and care-pack illustrations. Its editorial structure takes inspiration from Cuppy Foundation, charity: water, and RadiatingHope without reusing their content or imagery.

## Development

Use Node.js **22 LTS or 24 LTS** and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Browser and accessibility checks (run after building):

```sh
npx playwright install chromium
npm run test:e2e
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Story-led introduction, programme overview, pilot goal, latest explainers |
| `/about` | Mission, vision, values, current initiative/registration status |
| `/our-work` | Pack blueprint, pilot roadmap, reporting approach, calculator, budgets |
| `/our-work/[slug]` | Reusable, statically generated programme pages |
| `/get-involved` | Volunteer, partnership, hosting, and supply enquiries |
| `/stories` | Planning notes, explainers, and future verified field updates |
| `/stories/[slug]` | Reusable, statically generated editorial pages |
| `/contact` | Accessible click-to-reveal email, Copy, and Open email app actions |
| `/privacy` | Information handling and site functionality |

`/donate` temporarily redirects to `/get-involved`: **financial donations are not currently accepted**. There is no payment provider, checkout, donation tracking, fundraising total, or active sponsorship application. `/programs`, `/volunteer`, and `/updates` redirect to their corresponding destinations.

## Contact behavior

The public mailbox is constructed in the browser **only after the reveal button is clicked**. Neither the complete address nor a `mailto:` link is present in initial server HTML. Visitors can copy the address, select it manually if clipboard access is unavailable, or open their own email app.

This is basic anti-scraping friction, not strong obfuscation. No form is submitted to the site and no email delivery service or backend is configured. The user’s email app handles sending. There is no claim that clicking a button delivers a message.

## Publishing workflow — confirmed code-managed

Staff do **not** currently need a CMS. All public content is in typed records in `src/lib/content.ts`:

- `Program`: slug, status, title, summary, visual, and structured sections.
- `Story`: slug, category, excerpt, read time, optional real publication date, visual, and structured sections.
- `carePacks`: categories, item lists, and programme descriptions.

Add a record to publish a programme or story; the index cards, generated routes, and sitemap update from the same collection. Dynamic route parameters are generated at build time; unknown slugs return 404. CMS adapters can supply these types later without rebuilding layouts.

Do not invent dates, beneficiaries, testimonials, partnerships, fundraising totals, or outcomes. Existing editorial pieces are clearly labelled planning notes or programme explainers. The target of **100–200 mothers** is a pilot goal, not achieved reach. Distribution figures and health outcomes have not been reported. CAC registration is planned, not completed.

## Photography

No approved NGO photography was supplied, so the existing original illustrations remain in use. Do not substitute unrelated stock photos as evidence of RootedRibbons’ work.

To add an approved local photograph, place it under `public/images/` and set a programme/story `image`:

```ts
image: {
  src: '/images/approved-photo.jpg',
  alt: 'Specific, accurate description of what the photograph shows',
  width: 1600,
  height: 1200,
  credit: 'Photograph used with permission · photographer name',
}
```

The shared artwork component uses `next/image`, responsive `sizes`, and lazy loading for content images. SVGs stay local, and the home hero is preloaded. Review permissions and captions before publishing identifiable family images. A new remote image source requires an explicit allowlist entry in Next.js image configuration.

## Budgets and reporting

The ₦1,230 calculator is a **supply-planning tool**: 10 Maya small diapers + 40 Softcare wipes, excluding transport and packaging. It is not the price of the full delivery/clothing/sanitation/guidance pack. The supplied F&F budget is ₦295,200 for 240 sets; the separate Wigmore figures are retained as supplier planning notes.

Record actual spending and verified distribution separately from supplier quotes. Publish impact reports only when substantiated; do not infer lives saved from pack counts.

## Project structure

```text
src/app/          Routes, layouts, metadata, sitemap, robots, social image
src/components/  Shared navigation, footer, sections, UI, and client interactions
src/lib/         Typed content, site metadata, budget utilities
public/assets/   Original ribbon, tote, and flower artwork
design/          Original supplied tote print design
tests/           Budget/content tests and browser/accessibility tests
```

CSS-first design tokens are in `src/app/globals.css` using Tailwind v4 `@theme`. Layouts are mobile-first. Interactive navigation, email reveal, and calculator are isolated Client Components; the rest is server-rendered. Add page-specific extracted components in the route’s `_components/` folder when needed.

## Environment and deployment

No environment variables or secrets are required. `.env.example` documents this deliberately: no CMS, contact API, analytics, or payment integration has been configured.

Pushes to `main` in `git@github.com:juliethiri/rootedribbons.git` use the **existing connected Vercel deployment**. Do not create a second manual deployment or new project. The application is at the repository root. `vercel.json` explicitly selects the Next.js framework, `npm ci`, `npm run build`, and `.next` output, avoiding stale Vite/Other framework settings. Use Node 22 or 24. The Vercel project’s Root Directory should be the repository root.

The confirmed, publicly verified primary domain is `https://rootedribbons.com`, defined once in `src/lib/site.ts`. Every page has its own title, description, canonical, and Open Graph metadata; `/sitemap.xml`, `/robots.txt`, and a generated social image are included. The earlier `rootedribbons.vercel.app` alias is not the public production destination. Deployment-specific Vercel URLs may require Vercel login; use the custom domain to verify the public site.

Confirm the deployment’s successful GitHub/Vercel status and open the resulting production URL after a push. A successful local build or Git push alone is **not** evidence that Vercel deployed successfully.
