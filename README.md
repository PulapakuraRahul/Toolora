# TOOLORA

`npm install` · `npm run dev` · `npm run build` · `npm run preview`

## Deploy on Vercel
1. Import the repo. `vercel.json` already holds the SPA rewrite (React Router) and cache headers.
2. Set `VITE_SITE_URL` (for example `https://toolora.com`). Without it the build uses Vercel's production URL, or a placeholder locally, and warns.
3. The build writes `sitemap.xml`, `robots.txt` and a static HTML file per route with its own title, description and canonical URL.

## Before launch
- Finish the `[TODO: ...]` items in `src/data/legal.ts`, have them reviewed, then set `LEGAL_DRAFT = false`.
- Add real social links in `src/data/site.ts` (none render until listed).
- Tools with `implemented: false` get `noindex` and stay out of the sitemap until you flip the flag.
