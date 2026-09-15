# Production deployment

## One-time Cloudflare setup

1. Create or select the production PostgreSQL database.
2. Create a Cloudflare Hyperdrive configuration for that database.
3. Replace `REPLACE_WITH_PRODUCTION_HYPERDRIVE_ID` in `apps/web/wrangler.jsonc` with its ID.
4. Decide whether to keep the default `workers.dev` address or configure a custom domain in the production environment.
5. Run `pnpm cf:types` and commit the regenerated binding types.

## 1Password environments

Mount the production application Environment at `apps/web/.dev.vars.production`. It must define `APP_URL` and `BETTER_AUTH_SECRET`. Mount the production database Environment at `packages/db/.env.production`; it must define the direct `DATABASE_URL` used only by Drizzle Kit.

`pnpm secrets:production` streams the mounted application file to Wrangler's encrypted Worker secrets. Removed keys are not deleted by an env-formatted bulk upload.

## Release sequence

1. Run `pnpm check`.
2. Review migrations and run `pnpm db:migrate:production`.
3. Run `pnpm deploy:production`.
4. Verify `GET /health`, sign-in, session persistence, and Worker logs.

Database migration remains explicit so schema changes can be reviewed and deployed in a backward-compatible order before application code depends on them.
