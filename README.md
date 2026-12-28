# Sanjay Srivastav Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS and GSAP. It builds to static files in `dist/` and is hosted on GitHub Pages.

Live site: https://sanjaysrivastav56.github.io/sanjay-portfolio/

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

## Still to add

- Resume PDF as `public/resume.pdf`, linked from the Resume section in `src/App.tsx`.
- Contra profile link in `profile.links` in `src/data.ts`.

## Deployment

The site deploys automatically to GitHub Pages. Every push to the `main` branch runs the workflow in `.github/workflows/deploy.yml`, which builds the project and publishes the `dist/` output. The build output directory is `dist` and the build command is `npm run build`.

To redeploy manually, run that workflow from the repository's Actions tab.

## Notes

- TypeScript is pinned to the 5.x line for build compatibility.
- The loader and animations respect `prefers-reduced-motion`.
