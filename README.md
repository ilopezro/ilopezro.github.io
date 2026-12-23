# ilopezro.github.io

Personal site for Isai Lopez Rodas, statically exported with Next.js and deployed to GitHub Pages.

## Stack

- Next.js (static export) + React 19 + TypeScript
- Tailwind CSS v4 + Motion
- Node.js (see `.tool-versions`) + pnpm (pinned via `packageManager` in `package.json`)
- ESLint, Prettier, Knip, and Husky

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Checks & Production Build

```bash
pnpm lint
pnpm check:ts
pnpm knip
pnpm build
```
