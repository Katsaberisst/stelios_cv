# Stelios Katsaberis — Portfolio & CV

Personal one-page portfolio and printable single-page A4 CV built with Next.js (App Router), TypeScript, and Tailwind CSS.

No database, no runtime API calls, and no contact form. All profile content lives in one typed file: [`src/data/profile.ts`](src/data/profile.ts).

## Routes

- `/` — One-page portfolio (Hero, About, Skills, Projects, Experience, Education & Languages, Contact)
- `/cv` — Printable single-page A4 CV using the same data source
- `/sitemap.xml` — Generated sitemap
- `/robots.txt` — Crawler rules
- `/opengraph-image` — Generated OpenGraph social card
- `/icon.svg` — SVG monogram favicon

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks Before Deploying

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Before Going Live

1. Export the `/cv` page (or your final PDF CV) and place it at `public/cv.pdf` so the **Download CV (PDF)** buttons work.
2. Confirm permission from the three local business owners before adding live URLs for Project 2 in `src/data/profile.ts`.
3. Confirm the end year of the B.Sc. Digital Systems degree in `src/data/profile.ts`.

## Deploy to Vercel

1. Push this repository to GitHub (e.g. a new repository under `https://github.com/Katsaberisst`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import the repository — Vercel automatically detects Next.js.
4. Keep the default build settings (`npm run build`, output directory `.next`). No environment variables are required.
5. Click **Deploy**.
6. Once deployed, confirm the production URL matches `profile.siteUrl` (`https://katsaberis-cv.vercel.app`) in `src/data/profile.ts`.
