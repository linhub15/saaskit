# Architecture

SaaSKit is a pnpm and Turbo monorepo. `apps/web` contains the deployable TanStack Start application. `packages/db` owns the PostgreSQL Drizzle schema and migrations, `packages/auth` owns the Better Auth factory and client entrypoint, `packages/ui` owns reusable components, and `packages/domain` is reserved for framework-independent business rules.

The web application runs on Cloudflare Workers. Local development connects the Hyperdrive binding to Docker PostgreSQL. Production connects the same binding name to a Cloudflare Hyperdrive configuration. Worker-specific binding access stays in `apps/web`; shared packages receive ordinary values and database clients.
