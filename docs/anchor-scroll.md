# anchorScroll

Scrolls to the target of an in-page anchor smoothly, without changing the URL.

## Signature

```ts
anchorScroll(event: AnchorScrollEvent): void
```

| Parameter | Type                |                                                                                                                |
| --------- | ------------------- | -------------------------------------------------------------------------------------------------------------- |
| `event`   | `AnchorScrollEvent` | the click event of an element with an `href` such as `#id`: anything with `currentTarget` and `preventDefault` |

## Behavior

- Reads the id from the hash of the element's `href` and finds the element.
- When it exists, cancels the click and scrolls it into view, aligned to the top.
- Smooth, or instant with `prefers-reduced-motion: reduce`.
- When the hash is empty or the element doesn't exist, it does nothing: the browser follows the link as usual.
- The URL doesn't change: a client router sees no navigation.
- Call it from a click handler. On the server it does nothing.

## Example

```tsx
<a href="#install" onClick={anchorScroll}>
  install
</a>
```
