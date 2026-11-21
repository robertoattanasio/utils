# mediaQueryMatches

Tells whether a media query matches right now.

## Signature

```ts
mediaQueryMatches(query: string): boolean
```

| Parameter | Type     |                                 |
| --------- | -------- | ------------------------------- |
| `query`   | `string` | a media query, with parentheses |

Returns `window.matchMedia(query).matches`.

## Behavior

- One-shot read: it does not subscribe to changes.
- On the server returns `false`.

## Example

```ts
const reduced = mediaQueryMatches("(prefers-reduced-motion: reduce)");
const desktop = mediaQueryMatches("(min-width: 1024px)");
```
