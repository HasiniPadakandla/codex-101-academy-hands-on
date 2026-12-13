# Repository guidance

## Project summary

This Next.js Pages Router site supports Codex collaboration exercises. Prefer small, reviewable diffs and fast iteration with the development server.

## Key entrypoints

- `pages/index.tsx` composes the homepage from section components.
- `pages/_app.tsx` wraps all pages and loads global styles, default metadata, and analytics.
- `components/` contains reusable UI and homepage sections.
- `styles/globals.css` imports Tailwind and defines shared styles and theme values.

## Development workflow

1. Use the pnpm version pinned in `package.json`. Run `pnpm install` to install dependencies.
2. Run `pnpm dev` to start the Next.js development server with hot reload. Open the local URL printed by the server.

## Validation workflow

1. Run `pnpm lint` for ESLint checks.
2. Run `pnpm typecheck` for TypeScript checks.
3. Smoke-test affected pages and interactions in the browser using the development server. Record the routes or interactions checked and the outcomes.

## Guardrails

- Use the development server for iterative application changes. Do not run `pnpm build` during interactive work because it can interfere with hot reload.
- Keep diffs scoped to the requested change. Prefer TypeScript for new components and utilities, and colocate component-specific styles when practical.
- If dependencies change, update `pnpm-lock.yaml` and restart the development server so it picks up the changes.

## Definition of done

- `pnpm lint` and `pnpm typecheck` pass.
- Manual smoke-check steps and outcomes are documented.
- A PR summary and test plan are ready for review.
