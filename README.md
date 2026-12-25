# Rahul Kumar — DevOps Engineer Portfolio

Production-ready portfolio website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Pre-Launch Checklist (Important)

1. **Add your Resume PDF** — Place your real CV at `public/Rahul-Kumar-Resume.pdf`. No placeholder résumé was generated.
2. **Verify Impact Metrics** — Open `src/data/portfolio.ts` and review `IMPACT_METRICS`. Each metric defaults to `verified: false` ("Pending approval"). Set `verified: true` after confirming the numbers.
3. **Update Social URLs** — Replace the search URLs for `linkedinUrl` and `hashnodeUrl` in `src/data/portfolio.ts` with your exact profile handles.
4. **Add Portrait Photo** — Place your photo in `public/` and update the photo frame inside `src/components/About.tsx` (and optionally `src/components/Hero.tsx`).

## GitHub Pages Deployment

This repo includes `.github/workflows/deploy.yml` configured for automatic deployment on push to `main`:

- Recommended repository: `rahulsinha9.github.io` (URL: `https://rahulsinha9.github.io`)
- In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
- If deploying to a project repository instead (e.g. `https://rahulsinha9.github.io/portfolio/`), pass `VITE_BASE_PATH='/portfolio/'` during build.
