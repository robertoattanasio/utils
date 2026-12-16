# @robertoattanasio/utils

## 1.3.0
### Minor Changes

- 16561f6: The source files are reorganised: `index.ts` sits at the package root and `src` is flat, one file per helper, with its options type in the same file. Nothing changes in how it is imported.
  
  `anchorScroll` decodes the hash before looking for the element, so a link to an id with accented or non-Latin characters (`#perché`) scrolls smoothly too, instead of being followed as a plain link.
  
  `resourceDownload` no longer saves an error page as the file: a response that is not ok downloads nothing and rejects the promise. On the server it now does nothing instead of throwing.
  
  Breaking for whoever imports the type: `ViewTransitionOptions` is now `ViewTransitionCreateOptions`, named after its helper like the others.

## 1.2.0
### Minor Changes

- Add `anchorScroll`: smooth scroll to an in-page anchor without changing the URL.

## 1.1.0
### Minor Changes

- Add `viewTransitionCreate`: describes a view transition in JavaScript, with `start` to run one and `join` to animate one already running.

## 1.0.0

### Major Changes

- First stable release.
