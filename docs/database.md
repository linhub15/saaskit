# Database workflow

PostgreSQL schema and migrations live in `packages/db`. Application code imports the schema and database factories from `@saaskit/db`; it does not construct global production pools.

Local application requests use the Wrangler Hyperdrive binding's `localConnectionString`, which targets Docker PostgreSQL. Production requests create a PostgreSQL client from `HYPERDRIVE.connectionString` and close it after the request. Drizzle Kit uses `packages/db/.env` locally and `packages/db/.env.production` for production migrations.

Production migration credentials are deliberately separate from Worker secrets because migration tooling connects directly to PostgreSQL. Review generated SQL before running `pnpm db:migrate:production`.
