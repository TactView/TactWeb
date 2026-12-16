# TactWeb

The TactView home page: one page (`src/App.tsx`, styles in `src/index.css`) built with React, Vite and TypeScript.
Films and their posters are in `public/films/`, fonts in `public/fonts/`. The design is recorded in `DESIGN.md`, the
product context in `PRODUCT.md`.

## Running it

Node.js 18 or later.

```bash
npm ci            # install the locked dependencies
npm run dev       # dev server on http://localhost:3002 (next free port if taken), opens a browser
npm run build     # production build into dist/, what the host runs
npm run serve     # serve dist/ on http://localhost:4173
```

## Checks

```bash
npm run type-check     # tsc over the app and the Vite config
npm run lint           # ESLint
npx prettier --check . # formatting (npx fetches Prettier); .impeccable/ and dist/ are left out
```

Text files are kept with LF line endings (`.gitattributes`), so the formatting check passes on any checkout.
