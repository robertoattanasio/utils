# @robertoattanasio/utils

Helpers shared across my projects.

Private package, published on GitHub Packages.

## Install

The `@robertoattanasio` scope is served by GitHub Packages. Set it once per machine in `~/.npmrc`, with a GitHub token that has the `read:packages` scope:

```ini
@robertoattanasio:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<token>
```

Then install it:

```sh
npm install @robertoattanasio/utils
```

## Usage

Import the helpers you need from `@robertoattanasio/utils`. They are plain TypeScript: they work in React components and in any other code, and on the server they return a neutral value instead of throwing.

## Scripts

| Script                  | Description                             |
| ----------------------- | --------------------------------------- |
| `npm run dev`           | Recompile on every change               |
| `npm run build`         | Compile `src` into `dist`               |
| `npm run ts:check`      | Type-check the package                  |
| `npm run build:release` | Check, build, publish and push the tags |

## Releasing

```sh
npx changeset
npx changeset version
git commit -am "Release x.y.z"
npm run build:release
```

`npx changeset` describes the change, `npx changeset version` applies it to the version and the changelog.

Publishing needs the token in `~/.npmrc` to have the `write:packages` scope.
