# Pain Tracker

A simple, privacy‑friendly pain tracking app to log your pain level (1–10), add notes, and visualize trends over time. Entries are stored locally in your browser (no backend), with a clean UI built on shadcn/ui and Tailwind CSS.

## Features
- Log pain level: quick 1–10 slider with contextual labels
- Notes: optional text note for each entry
- Trends: average, total entries, up/down/stable indicator
- Charts: last 10 entries visualized with Recharts
- Recent entries: quick list with timestamps
- Local storage: data persists in your browser only
- Theming: token‑driven light/dark via `next-themes`

## Tech Stack
- Next.js 15 (App Router) + React 19
- Tailwind CSS 4 + PostCSS
- shadcn/ui + Radix primitives
- Recharts for the line chart
- lucide-react icons
- Vercel Analytics (lightweight)

## Quick Start
Prerequisites:
- Node.js 18.18+ (LTS recommended)
- pnpm 9+

Install and run locally:
- `pnpm install`
- `pnpm dev`
- Visit `http://localhost:3000`

Production build:
- `pnpm build`
- `pnpm start`

Lint:
- `pnpm lint`

Note: The Next.js config ignores TypeScript and ESLint errors during build. Please still fix issues locally before committing.

## Project Structure
- `app/` — App Router pages, `layout.tsx`, `page.tsx`, global styles in `app/globals.css`
- `components/ui/` — shadcn/ui components (Radix-based)
- `components/theme-provider.tsx` — Theme provider (`next-themes`)
- `hooks/` — Custom hooks (e.g., `use-toast.ts`, `use-mobile.ts`)
- `lib/utils.ts` — Utilities (e.g., `cn` className helper)
- `public/` — Static assets
- `next.config.mjs`, `tsconfig.json`, `components.json`, `postcss.config.mjs` — Build and UI configuration

## How It Works
- State: `app/page.tsx` manages pain level, note, and entries.
- Persistence: entries read/write to `localStorage` under `painEntries`.
- Charts: last 10 entries rendered via Recharts in a responsive container.
- UI: shadcn/ui primitives (Button, Card, Badge, Slider, Textarea, etc.).
- Theming: `ThemeProvider` wraps the app; Tailwind tokens drive colors and radii.

## Conventions
- TypeScript in strict mode
- Path aliases: `@/*` (e.g., `@/components`, `@/lib/utils`)
- Components in PascalCase under `components/` and `components/ui/`
- Tailwind utility classes in components; keep class lists readable

## Testing (Recommended)
This repo currently has no test runner. Suggested setup:
- Unit: Vitest + React Testing Library (`*.test.tsx`)
- E2E: Playwright
Prioritize critical UI and utility paths (forms, charts, toasts).

## Deployment
- Any Next.js host works; Vercel is recommended
- No environment variables required
- Images are unoptimized in `next.config.mjs` (simple static usage)

## Acknowledgements
- shadcn/ui, Radix UI, Tailwind CSS, Recharts, lucide-react

