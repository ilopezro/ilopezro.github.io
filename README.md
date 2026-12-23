# ilopezro.github.io

Personal site for Isai Lopez Rodas, statically exported with Next.js and deployed to GitHub Pages.

## Stack

- Next.js (static export) + React 19 + TypeScript
- Tailwind CSS v4 + Motion
- Node.js (see `.tool-versions`) + npm
- ESLint, Prettier, Knip, and Husky

## Local Development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Checks & Production Build

```bash
npm run lint
npm run check:ts
npm run knip
npm run build
```
