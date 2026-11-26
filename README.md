# SaaSKit

A modern SaaS starter built with TanStack Start, React 19, Tailwind CSS 4, Better Auth, Drizzle ORM, PostgreSQL, PostHog, Storybook, and Vitest.

## Requirements

- Git
- pnpm 12.23.0, installed using the [standalone installer](https://pnpm.io/installation#using-a-standalone-script)

On macOS or Linux, install pnpm without installing Node.js first:

```sh
curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=12.23.0 sh -
```

Restart your terminal after installation. Node.js is managed automatically by pnpm through `devEngines.runtime` in `package.json`. Running `pnpm install` downloads Node.js 26.13.1 and records its version and checksum in `pnpm-lock.yaml`. Project commands such as `pnpm dev`, `pnpm check`, and `pnpm exec node --version` use that managed runtime. No separate Node.js installation or version manager is required.

The app also needs a PostgreSQL database. Use a hosted or existing database to keep machine requirements to Git and pnpm, or install Docker with Compose to run the bundled local PostgreSQL container.

## Local setup

1. Clone the repository with Git and enter the project directory.
2. Copy `.env.example` to `.env` and replace the authentication and PostHog placeholders.
3. Install dependencies and the managed Node.js runtime with `pnpm install`.
4. Set `DATABASE_URL` in `.env` to your PostgreSQL connection string. If using Docker for local PostgreSQL, start it with `pnpm db:up` and use the matching database settings from `.env`.
5. Apply the database schema with `pnpm drizzle migrate`.
6. Start the app with `pnpm dev`.

Run any Drizzle Kit command through `pnpm drizzle`, such as `pnpm drizzle generate`, `pnpm drizzle migrate`, or `pnpm drizzle studio`. Use `pnpm drizzle push` only for disposable local databases; committed environments should use migrations.

Drizzle ORM and Drizzle Kit use matching `1.0.0-rc.5` releases. Migration history uses the v1 folder format. Before migrating an existing database created with Drizzle 0.x, follow the [Drizzle v1 upgrade guidance](https://orm.drizzle.team/docs/upgrade-v1) for upgrading its migration metadata.

The `.env` file is the single source for local database configuration. Its `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, and `POSTGRES_PORT` values configure the Docker container, while `DATABASE_URL` supplies the matching connection to the app and Drizzle Studio. When changing the local database settings, update the corresponding parts of `DATABASE_URL` too. In serverless environments, only `DATABASE_URL` is required.

Use `pnpm db:status` to inspect the PostgreSQL container and `pnpm db:down` to stop it. Database data persists in the `postgres_data` Docker volume between restarts. PostgreSQL only applies username, password, and database changes when initializing a new volume.

## Quality checks

- `pnpm check` runs typechecking, linting, formatting checks, tests, and the production build.
- `pnpm typecheck` runs Oxc's `tsrs` beta compiler. Storybook still uses the stable `typescript` package for component documentation.
- `pnpm storybook` starts the component workshop.
- `pnpm build-storybook` verifies the static Storybook build.

Knip is installed as a development dependency for future unused dependency, export, and file checks. Run it manually with `pnpm exec knip`; project configuration and integration into `pnpm check` are deferred.

Server secrets and database access stay behind TanStack Start's server-only import boundary. Client-visible configuration must use the `VITE_` prefix; never expose database or authentication secrets that way.
