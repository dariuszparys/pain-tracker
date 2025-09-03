# Repository Guidelines

## Project Structure & Module Organization
- Source: Next.js App Router in `app/` (`layout.tsx`, `page.tsx`, route segments). Global styles in `app/globals.css`.
- UI: Reusable components in `components/ui/` (shadcn/ui + Radix). App-level helpers in `components/` and `components/theme-provider.tsx`.
- Utilities & Hooks: Helpers in `lib/utils.ts`; custom hooks in `hooks/` (e.g., `use-toast.ts`, `use-mobile.ts`).
- Assets: Static files in `public/`.
- Config: `next.config.mjs`, `tsconfig.json`, `components.json` (shadcn aliases), PostCSS/Tailwind in `postcss.config.mjs` and Tailwind via `app/globals.css`.

## Build, Test, and Development Commands
- `pnpm dev`: Run the app locally at `http://localhost:3000`.
- `pnpm build`: Production build via Next.js.
- `pnpm start`: Start the production server (after build).
- `pnpm lint`: Run ESLint (Next.js config). Fix issues before opening a PR.

## Coding Style & Naming Conventions
- Language: TypeScript (`.ts`/`.tsx`), strict mode enabled in `tsconfig.json`.
- Imports: Use path aliases (e.g., `@/components`, `@/lib/utils`).
- Components: PascalCase file names in `components/` and `components/ui/` (e.g., `Button.tsx`).
- Hooks: `use-*.ts` in `hooks/` (e.g., `use-mobile.ts`).
- Styling: Tailwind CSS classes in components; keep class lists readable and consistent.
- Linting: Follow `pnpm lint`. Note: build ignores TS/ESLint errors; still fix locally.

## Testing Guidelines
- Current status: No test runner configured.
- Recommendation: Add unit tests with Vitest + React Testing Library (`*.test.tsx` colocated or under `__tests__/`), and E2E with Playwright.
- Coverage: Aim for critical UI and utility paths first (forms, charts, toasts).

## Commit & Pull Request Guidelines
- Commits: Use Conventional Commits style for clarity, e.g., `feat: add daily pain chart`, `fix(ui): guard null data in tooltip`.
- Branches: Short, kebab-case names, e.g., `feat/pain-entry-form`.
- PRs: Provide a concise description, screenshots for UI changes, steps to validate locally, and link related issues.
- Quality: Run `pnpm lint` and test locally; ensure accessibility basics (labels, focus states).

## Architecture & UI Notes
- Stack: Next.js 15 (App Router), React 19, Tailwind CSS 4, shadcn/ui (see `components.json`), Radix primitives, lucide icons.
- Theming: Provided by `components/theme-provider.tsx` and Tailwind; keep components token-driven.
- Performance: Prefer server components by default; mark client components sparingly (`"use client"`).
