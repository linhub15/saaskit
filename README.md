# SaaSKit

A modern SaaS starter built with TanStack Start, React 19, Tailwind CSS 4, Better Auth, Drizzle ORM, PostgreSQL, PostHog, Storybook, and Vitest.

## Requirements

- Node.js 22.12 or newer
- pnpm 11.12
- PostgreSQL

## Local setup

1. Copy `.env.example` to `.env.local` and replace every placeholder.
2. Install dependencies with `pnpm install`.
3. Apply the database schema with `pnpm db:migrate`.
4. Start the app with `pnpm dev`.

Generate a new migration after changing `src/db/schema.ts` with `pnpm db:generate`. Use `db:push` only for disposable local databases; committed environments should use migrations.

## Quality checks

- `pnpm check` runs typechecking, linting, formatting checks, tests, and the production build.
- `pnpm storybook` starts the component workshop.
- `pnpm build-storybook` verifies the static Storybook build.

Server secrets and database access stay behind TanStack Start's server-only import boundary. Client-visible configuration must use the `VITE_` prefix; never expose database or authentication secrets that way.
