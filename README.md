# Josh Mondragon Portfolio

A static Astro portfolio and resume for Josh Mondragon, designed for deployment to Cloudflare Pages.

## Development

```sh
npm install
npm run dev
npm run lint
npm run format
npm run format:check
npm run build
```

The home page includes dedicated browser print styling. The production build generates `dist/Josh-Mondragon-Resume.pdf` from that same page, with letter-sized pages, print typography, and controlled page breaks. It also generates `dist/og-image.png` from the shared resume data, keeping the social preview image in sync with the current name, title, and description.

## Cloudflare Pages

Connect the `jmondragon/resume` GitHub repository to Cloudflare Pages with these build settings:

- Production branch: `master`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node.js version: `22`

Cloudflare Pages will deploy production builds from `master` and create preview deployments for pull requests and other branches. The build script installs Playwright Chromium before generating the social preview image and downloadable PDF. GitHub Actions runs ESLint, Prettier's check mode, `astro check`, and the production build on pushes and pull requests.

Add `joshmondragon.com` under the Pages project's **Custom domains** after the first deployment. Do not set `RESUME_PHONE` or `RESUME_ADDRESS` in public build settings; these are optional local-only overrides.

## Content

Edit `src/data/resume.ts` to update web and print resume content from one source of truth.

Optional local-only contact overrides can be supplied through `.env.local`:

```dotenv
RESUME_PHONE=...
RESUME_ADDRESS=...
```
