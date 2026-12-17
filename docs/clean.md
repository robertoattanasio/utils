# clean

Removes dependencies, build outputs and caches from the project root.

```sh
node node_modules/@robertoattanasio/utils/scripts/clean.js
```

A project that uses it writes the line in its own `package.json`, usually at the start of `build`:

```json
"build": "node node_modules/@robertoattanasio/utils/scripts/clean.js && npm install && vite build"
```

## Removes

`node_modules`, `package-lock.json`, `dist`, `release`, `.release`, `.output`, `.tanstack`, `.vite`.

## Behavior

- Only the paths that exist are removed, and listed: `Removed node_modules, dist`.
- With nothing to remove it prints `Nothing to remove`.
- `lib/` is not touched.
- It removes the `node_modules` it runs from: the script is already loaded, so it finishes, and the next step has to install again.
- Outside a project root, with no `package.json` next to it, it removes nothing and exits with an error.
- A removal that fails because something writes into the folder meanwhile, such as an editor reindexing `node_modules` (`ENOTEMPTY`, `EBUSY`, `EPERM`), is retried up to 5 times, 200ms apart.
