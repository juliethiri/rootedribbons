# RootedRibbons

Next.js 16 App Router, React, strict TypeScript, Tailwind v4, and npm.
The application and Git repository root is `/Users/Jouliette/Downloads/RootedRibbons`.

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

Main pages: Home, About, Our work, Get involved, Stories, Contact, and Privacy.
Programme and story details are generated from `src/lib/content.ts`; unknown
slugs return 404. Add or edit typed records there to publish content. Metadata,
sitemap, and robots are generated in `src/app/`.

The Nigeria pilot's **100–200 mothers** figure is a goal, not achieved reach.
CAC registration is planned. Publish verified results separately from plans.
The **₦1,230 starter set** covers 10 Maya small diapers and 40 Softcare wipes,
excluding transport and packaging; it is not the full care pack. The F&F quote
is ₦295,200 for 240 starter sets; Wigmore quotes are separate planning notes.

Financial donations are closed. `/donate` redirects to `/get-involved`;
`/programs`, `/volunteer`, and `/updates` redirect to the appropriate pages.
Contact reveals the email address only after a click, then offers copy and
mailto actions. No full email address appears in initial HTML. There is no
contact-delivery backend, payment integration, newsletter, analytics, or CMS.

## Photos and videos

Drop website-ready files into these folders:

```text
public/media/photos/        Photos: JPG, PNG, WebP
public/media/videos/        Videos: MP4
public/media/placeholders/  Temporary images currently used in the layout
```

Assignments live in `src/lib/media.ts`; individual programme/story images are
set in `src/lib/content.ts`. A file is not displayed automatically when added.
Use `/media/photos/filename.jpg` as its source and supply its actual width,
height, accurate alt text, and optional credit.

- `hero`: 16:9 desktop image, faces on the right and clear space on the left.
- `heroMobile`: 6:7 portrait source, selected below 700px.
- `carePacks`, `community`, `behindTheScenes`: programme, story, and support media.

`MediaFrame` uses responsive Next.js images and labels placeholder sources.
Check mobile crops when replacing images. Video playback is connected after
clips are chosen; supply a poster and a description/transcript with each clip.
Files under `public/` become publicly accessible when deployed.

Generation prompts and proposed filenames are in
[IMAGE-VIDEO-PROMPTS.md](IMAGE-VIDEO-PROMPTS.md). Generated imagery is conceptual,
not evidence of real beneficiaries or programme activity.

## Design and icons

Manrope headings/body and restrained Literata wordmark/caption accents are
self-hosted with `next/font/google`. Ivory, forest green, and small dusty-pink
accents support a mission-led flow inspired by RadiatingHope, charity: water,
and Cuppy Foundation. Design tokens and responsive styles are in
`src/app/globals.css`.

Phosphor **Light** icons are inline SVGs in `src/components/ui/icon.tsx`, using
original paths/viewBox, `currentColor`, and a 24px default. No icon package or
runtime fetch is used. Decorative icons are hidden from assistive technology;
icon-only controls have accessible labels. Internal links and CTAs have no
decorative arrows; functional back/disclosure/action icons remain. Reserve
up-right arrows for occasional external links.

Copyright (c) 2023 Phosphor Icons, MIT. The full required notice is distributed
at [public/licenses/phosphor-icons.txt](public/licenses/phosphor-icons.txt).

## Deployment

Pushes to `main` in `git@github.com:juliethiri/rootedribbons.git` deploy through
the existing connected Vercel project. Root Directory is the repository root;
`vercel.json` specifies Next.js, `npm ci`, `npm run build`, and `.next` output.
The primary domain is **https://rootedribbons.com**, set in `src/lib/site.ts`.
Verify the Vercel deployment and live domain after pushing; a successful local
build or Git push alone does not verify deployment.
