# Sanjay Srivastav Portfolio

A static React, TypeScript, Vite and GSAP portfolio. The production build is plain static files in `dist/`, so it can be hosted free on Cloudflare Pages or GitHub Pages.

## Run locally

```powershell
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build and preview

```powershell
npm run build
npm run preview
```

## Content

All text, links and project details are in `src/data.ts`. Project images are in `public/projects/`.

## Before publishing

- Add the resume PDF as `public/resume.pdf` and link it in the Resume section of `src/App.tsx`.
- Add a Contra link to `profile.links` in `src/data.ts` once you provide it.
- Add screenshots for the Neural Style Transfer project to its `images` list in `src/data.ts`.

## Deploy to Cloudflare Pages (Git integration)

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard, open Workers & Pages, choose Create, then Pages, then Connect to Git, and select the repository.
3. Use these build settings:
   - Framework preset: Vite (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Optionally set the environment variable `NODE_VERSION` to `22`.
5. Deploy. Each push to the main branch redeploys automatically.

The site then gets a free `*.pages.dev` address. A custom domain is optional.

## Hosting notes

Cloudflare's free-plan limits can change. Check https://developers.cloudflare.com/pages/platform/limits/ before relying on them. Keep the source on GitHub so the site can be moved to GitHub Pages if needed.

## Notes

- TypeScript is pinned to 5.x because the 7.x native compiler failed to run in this environment.
- The loader and animations respect `prefers-reduced-motion`.
