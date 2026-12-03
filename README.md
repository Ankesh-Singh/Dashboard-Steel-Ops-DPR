# SteelOps DPR

A responsive steel-plant operations dashboard built with Next.js, TypeScript, shadcn/ui, Recharts, and Motion. All operational data is local, typed demo data; the project has no backend or database dependency.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Included

- Executive dashboard plus production, maintenance, quality, inventory, dispatch, energy, and machine operations
- Reports, analytics, and user/display settings
- Three plant-specific datasets that update metrics, charts, tables, alerts, machine names, and exported CSV data
- Search command palette (`Cmd/Ctrl + K`), filters, pagination, table search, menus, notifications, report previews, export, and dark mode

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Cloudflare Pages

The app uses Next.js static export and writes the production site to `out/`.

- Build command: `pnpm pages:build`
- Build output directory: `out`
- Node.js version: 22 or newer

After authenticating Wrangler with Cloudflare:

```bash
pnpm pages:deploy
```

No environment variables are required.
