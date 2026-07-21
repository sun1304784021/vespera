# Vespera — Cinematic Space Travel

[中文文档](./README.zh-CN.md)

A responsive React 18 landing page with rAF-driven looping video crossfades, Framer Motion entrances, liquid-glass UI, and a perspective-projected canvas particle field.

**Live site:** https://sun1304784021.github.io/vespera/

## Features

- Full-bleed cinematic hero with crossfading video loops
- Framer Motion entrances with reduced-motion support
- Liquid-glass navigation and CTA controls
- Canvas starfield with perspective projection
- Centralized animation tuning via `src/motion.config.ts`
- Vite + React 18 + TypeScript + Tailwind CSS

## Requirements

- Node.js `>= 18.18.0`
- npm (comes with Node.js)

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |

## Deploy (GitHub Pages)

Pushing to `main` triggers GitHub Actions to build and publish the static site.

1. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. After the workflow succeeds, open: https://sun1304784021.github.io/vespera/

You can also re-run deploy manually from the **Actions** tab (`Deploy to GitHub Pages`).

## Project structure

```text
vespera/
├── public/                 # Static assets
├── src/
│   ├── components/         # UI & animation components
│   ├── App.tsx             # Main landing page
│   ├── index.css           # Global styles
│   ├── main.tsx            # App entry
│   └── motion.config.ts    # Shared motion constants
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Documentation

- English: [README.md](./README.md)
- 中文: [README.zh-CN.md](./README.zh-CN.md)

## Git commit restrictions

This repository uses `.gitignore` to keep the following out of version control:

- `node_modules/` and package manager caches
- Build outputs (`dist/`, `build/`, `.vite/`)
- Environment secrets (`.env*`, keys, credentials)
- Logs, coverage, OS, and IDE noise

Do **not** commit secrets or generated build artifacts. Prefer committing source, config, and documentation only.

## License

Private project. All rights reserved unless otherwise stated.
