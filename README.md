# @robertoattanasio/utils

Plain TypeScript helpers shared across my projects, and two scripts a project runs from its own `package.json`.
Private package, published on GitHub Packages.

## Installation

The `@robertoattanasio` scope is served by GitHub Packages. Set it once per machine in `~/.npmrc`, with a GitHub token that has the `read:packages` scope:

```ini
@robertoattanasio:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<token>
```

Then install it:

```sh
npm install @robertoattanasio/utils
```

## API

- [anchorScroll](./docs/anchor-scroll.md): scrolls to the target of an in-page anchor, without changing the URL
- [cssVariableGet](./docs/css-variable-get.md): reads the computed value of a CSS custom property
- [mediaQueryMatches](./docs/media-query-matches.md): tells whether a media query matches right now
- [resourceDownload](./docs/resource-download.md): downloads a file from a URL under a chosen file name
- [viewTransitionCreate](./docs/view-transition-create.md): a root view transition described in JavaScript

## Project scripts

Node scripts a project runs from its root. No command is installed: the project writes the line in its own `package.json`.

- [og-image](./docs/og-image.md): takes the Open Graph image of the running site
- [clean](./docs/clean.md): removes dependencies, build outputs and caches

## Scripts

The scripts of this package: see [docs/scripts.md](./docs/scripts.md).
