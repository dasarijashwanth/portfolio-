# Dasari Jashwanth — Portfolio

Personal portfolio for **Dasari Jashwanth** (`DJ`), built with zero-framework HTML, CSS, and vanilla ES modules plus a lightweight Node.js asset-splitting build script for Vercel.

## Customize

Edit [`portfolio-data.js`](portfolio-data.js) to update `window.PORTFOLIO` (`profile`, `stats`, `ticker`, `projects`, `experience`, `skills`, and `faqs`).

## Local development

```bash
npm run dev       # Serves source files at http://localhost:3000
npm run build     # Splits and hashes CSS/JS into dist/
npm run preview   # Serves built dist/ at http://localhost:3000
```

## Deploy to Vercel

`vercel.json` is preconfigured with:
- Build command: `node scripts/build.mjs`
- Output directory: `dist`

Push to GitHub and import the repository in Vercel to deploy.
