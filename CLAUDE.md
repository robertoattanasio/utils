# @robertoattanasio/utils

Plain TypeScript helpers shared across my projects. Private package on GitHub Packages.

## Docs

- [README.md](./README.md): install, list of the API.
- [docs/](./docs/): one file per helper, plus [scripts.md](./docs/scripts.md) and [release.md](./docs/release.md).

Read the helper's doc before changing it. When a helper changes, update its doc in the same change.

## Structure

```
src/
  index.ts
  helpers/<name_snake_case>/<name_snake_case>.ts
  helpers/<name_snake_case>/type.ts
docs/
  <name-kebab-case>.md
```

## Conventions

- One helper per folder. Its options type, if any, lives in `type.ts` next to it.
- Every helper and type is exported by name from `src/index.ts`.
- Helpers are `const` arrow functions, named `<subject><Verb>`: `cssVariableGet`, `resourceDownload`.
- Options with more than one field are passed as one object.
- Relative imports end in `.js`.
- No dependencies and no React: plain TypeScript, DOM types only.
- Code that reads `document` or `window` at call time guards for the server and returns a neutral value.
- No comments in the code unless asked.

## Adding a helper

1. `src/helpers/<name>/<name>.ts`, and `type.ts` if it takes options.
2. Export it, and its type, from `src/index.ts`.
3. `docs/<name>.md`, same layout as the others: Signature, Behavior, Example.
4. Link it under API in `README.md`.
5. `npm run ts:check`.
