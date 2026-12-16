# mediaQueryMatches

Tells whether a media query matches right now.

```ts
mediaQueryMatches(query: string): boolean
```

| Option  | Type     | Required | Default |                                 |
| ------- | -------- | -------- | ------- | ------------------------------- |
| `query` | `string` | yes      |         | a media query, with parentheses |

## Returns

A `boolean`: `window.matchMedia(query).matches`.

## Behavior

- One-shot read: it does not subscribe to changes.
- On the server returns `false`.

## Example

```ts
const reduced = mediaQueryMatches("(prefers-reduced-motion: reduce)");
const desktop = mediaQueryMatches("(min-width: 1024px)");
```
