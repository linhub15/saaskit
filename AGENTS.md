# Repository instructions

## Workspace

- Use pnpm for dependency and workspace management.
- Use Turbo to run workspace tasks.
- Put deployable applications in `apps/` and shared packages in `packages/`.
- Keep domain business rules independent of React, TanStack, Cloudflare, Drizzle, and persistence libraries.
- Run `pnpm check` for repository-wide validation.

## Documentation

- Start documentation work at [`docs/index.md`](docs/index.md).
- Keep documentation links relative.
- Update the index when adding a top-level documentation page.
