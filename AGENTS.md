# Repository Guidelines

## Project Structure & Module Organization
- Source: Next.js App Router in `app/` (`layout.tsx`, `page.tsx`, route segments). Global styles in `app/globals.css`.
- UI: Reusable components in `components/ui/` (shadcn/ui + Radix). App-level components in `components/` and theming via `components/theme-provider.tsx`.
- Utilities & Hooks: Helpers in `lib/utils.ts`; custom hooks in `hooks/` (e.g., `use-toast.ts`, `use-mobile.ts`).
- Assets: Static files in `public/`.
- Config: `next.config.mjs`, `tsconfig.json`, `components.json` (shadcn aliases), Tailwind/PostCSS in `postcss.config.mjs` and `app/globals.css`.

## Build, Test, and Development Commands
- `pnpm dev`: Run locally at `http://localhost:3000`.
- `pnpm build`: Create a production build with Next.js.
- `pnpm start`: Serve the production build.
- `pnpm lint`: Run ESLint (Next.js config). Fix issues before PRs.
- Testing: No runner configured yet. Recommended: Vitest + React Testing Library and Playwright. After setup, add `pnpm test` and document scripts.

## Coding Style & Naming Conventions
- Language: TypeScript, strict mode enabled in `tsconfig.json`.
- Imports: Use path aliases (e.g., `@/components`, `@/lib/utils`).
- Components: PascalCase in `components/` and `components/ui/` (e.g., `Button.tsx`).
- Hooks: `use-*.ts` in `hooks/` (e.g., `use-mobile.ts`).
- Styling: Tailwind CSS classes; keep class lists readable and consistent.
- Linting: Use `pnpm lint`. The build ignores TS/ESLint errors, but fix locally.

## Testing Guidelines
- Status: No tests yet. Start with unit tests for utilities and critical UI; add E2E for key flows.
- Tools: Vitest + React Testing Library (`*.test.ts(x)` colocated or under `__tests__/`), Playwright for E2E.
- Coverage: Focus on forms, charts, and toasts. Aim for pragmatic coverage over  thresholds early on.
- Example: `pnpm vitest` and `pnpm playwright test` after adding the tools.

## Commit & Pull Request Guidelines
- Commits: Use Conventional Commits, e.g., `feat: add daily pain chart`, `fix(ui): guard null data in tooltip`.
- Branches: Short, kebab-case, e.g., `feat/pain-entry-form`.
- PRs: Provide a concise description, screenshots for UI changes, steps to validate locally, and link related issues.
- Quality: Run `pnpm lint` and verify accessibility basics (labels, focus states) before requesting review.

## Architecture & UI Notes
- Stack: Next.js 15 (App Router), React 19, Tailwind CSS 4, shadcn/ui, Radix primitives, lucide icons.
- Theming: `components/theme-provider.tsx` + Tailwind tokens; prefer server components by default and mark client components sparingly (`"use client"`).

