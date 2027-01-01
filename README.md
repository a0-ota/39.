# 39（さく）｜Astro site starter

This is a private local preview scaffold for the 39 lifestyle media site. It is not published.

## Requirements
- Node.js 20.19+ or 22.12+

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Astro (normally http://localhost:4321).

## Build
```bash
npm run build
npm run preview
```

## Deployment later
The project is configured as a static Astro site. Before deployment, replace `site` in `astro.config.mjs` with the actual domain (or the Cloudflare Pages URL), connect the repository to Cloudflare Pages, and use:
- Build command: `npm run build`
- Build output directory: `dist`

## Current state
- Homepage: three-column editorial layout (themes / latest articles / about)
- About page: provisional copy
- BC-01 article preview: included with two infographic assets
- No analytics, ads, affiliate links, or public deployment configured
