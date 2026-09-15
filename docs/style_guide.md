# Style guide

- Use lowercase snake_case for source filenames and directories unless a framework requires another name.
- Use lowercase kebab-case for npm package names under the `@saaskit/*` scope.
- Use camelCase for JavaScript and TypeScript values and PascalCase for types and components.
- Prefer type aliases over interfaces and avoid TypeScript enums.
- Use lowercase snake_case for database identifiers and map them to normal TypeScript names at the schema boundary.
- Keep framework-independent business rules in `packages/domain`.
