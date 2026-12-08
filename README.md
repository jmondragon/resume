# Joshua Mondragon Portfolio

A static Astro portfolio and resume for Joshua Mondragon, designed for deployment to Cloudflare Pages.

## Development

```sh
npm install
npm run dev
npm run build
```

The home page includes dedicated browser print styling. The production build generates `dist/Joshua-Mondragon-Resume.pdf` from that same page, with letter-sized pages, print typography, and controlled page breaks.

## Cloudflare Pages

Connect the `jmondragon/resume` GitHub repository to Cloudflare Pages with these build settings:

- Production branch: `master`
- Build command: `npx playwright install --with-deps chromium && npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node.js version: `22`

Cloudflare Pages will deploy production builds from `master` and create preview deployments for pull requests and other branches. The Chromium installation is required because the build generates the downloadable PDF with Playwright. GitHub Actions separately runs `astro check` and the production build on pushes and pull requests.

Add `joshmondragon.com` under the Pages project's **Custom domains** after the first deployment. Do not set `RESUME_PHONE` or `RESUME_ADDRESS` in public build settings; these are optional local-only overrides.

## Content

Edit `src/data/resume.ts` to update web and print resume content from one source of truth.

Optional local-only contact overrides can be supplied through `.env.local`:

```dotenv
RESUME_PHONE=...
RESUME_ADDRESS=...
```
