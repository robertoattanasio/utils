# @robertoattanasio/utils

Plain TypeScript helpers shared across Roberto Attanasio's projects, and a script a project runs from its own `package.json`.

## Installation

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

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
