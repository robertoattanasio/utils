# anchorScroll

Scrolls to the target of an in-page anchor smoothly, without changing the URL.

```ts
anchorScroll(event: AnchorScrollEvent): void
```

| Option  | Type                | Required | Default |                                                                                                                |
| ------- | ------------------- | -------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| `event` | `AnchorScrollEvent` | yes      |         | the click event of an element with an `href` such as `#id`: anything with `currentTarget` and `preventDefault` |

Types: `AnchorScrollEvent`.

## Behavior

- Reads the id from the hash of the element's `href` and finds the element. The hash is decoded first, so an id with accented or non-Latin characters (`#perché`) is found.
- When it exists, cancels the click and scrolls it into view, aligned to the top.
- Smooth, or with `prefers-reduced-motion: reduce` the browser's own behavior (`behavior: "auto"`): instant, unless CSS sets `scroll-behavior`.
- When the hash is empty or the element doesn't exist, it does nothing: the browser follows the link as usual.
- The URL doesn't change: a client router sees no navigation.
- Call it from a click handler. On the server it does nothing.

## Example

```tsx
<a href="#install" onClick={anchorScroll}>
  install
</a>
```
