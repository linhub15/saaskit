# Local development

## Prerequisites

- Node.js 24 or newer
- pnpm 12.3.4
- Docker
- 1Password desktop app for the mounted-secret workflow

Run `pnpm install`, then `pnpm db:up`. In 1Password, connect the local Environment to `apps/web/.dev.vars` and `packages/db/.env`. The web mount must define `APP_URL` and `BETTER_AUTH_SECRET`; the database mount must define `DATABASE_URL`. The paths are named pipes managed by 1Password, so plaintext values are not stored in the repository.

The expected local values are `http://localhost:3000` for `APP_URL` and `postgresql://username:password@localhost:5432/saaskit` for `DATABASE_URL`. Start the workspace with `pnpm dev`.

Use `pnpm db:migrate` to apply committed migrations, `pnpm db:generate` after intentional schema changes, and `pnpm db:studio` to inspect data. `pnpm db:reset` refuses non-local hosts and database names other than `saaskit` before rebuilding the local schema.

Run `pnpm check` for repository-wide validation.
