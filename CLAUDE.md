# @robertoattanasio/utils

Plain TypeScript helpers shared across my projects, and the Node scripts a project runs from its own `package.json`. Private package on GitHub Packages.

## Docs

- [README.md](./README.md): install, list of the API.
- [docs/](./docs/): one file per helper and per project script, plus [scripts.md](./docs/scripts.md), the npm scripts of this package, and [release.md](./docs/release.md).

Read the helper's doc before changing it. When a helper changes, update its doc in the same change.

## Structure

```
index.ts
src/
  <name>.ts        a helper
scripts/
  <name>.js        a project script
docs/
  <name-kebab-case>.md
```

## Conventions

- One helper per file. Its options type, if any, lives in the same file, after the helper.
- Every helper and type is exported by name from `index.ts`.
- Helpers are `const` arrow functions, named `<subject><Verb>`: `cssVariableGet`, `resourceDownload`.
- Options with more than one field are passed as one object.
- Relative imports end in `.js`.
- No dependencies and no React: plain TypeScript, DOM types only.
- Code that reads `document` or `window` at call time guards for the server and returns a neutral value.
- No comments in the code unless asked.

## Project scripts

- A script in `scripts/` is plain JavaScript run by Node as it is, never compiled: `node node_modules/@robertoattanasio/utils/scripts/<name>.js`. It is not exported from `index.ts` and the package has no `bin`: the project that wants it writes the line in its own `package.json`.
- One script per file, with what it needs inside: no file shared between scripts, no dependencies, only Node's own modules.
- It works on the folder it is run from, checks that a `package.json` is there, and on a mistake prints `<name>: <what to do>` and exits with 1.
- Its doc is `docs/<name>.md`, linked under Project scripts in `README.md`.

## Adding a helper

1. `src/<name>.ts`, with its options type after the helper if it takes options.
2. Export it, and its type, from `index.ts`.
3. `docs/<name>.md`, same layout as the others: the signature, the table of what it takes, Returns when it returns something, Behavior, Example.
4. Link it under API in `README.md`.
5. `npm run ts:check`.
