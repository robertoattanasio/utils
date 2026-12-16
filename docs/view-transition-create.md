# viewTransitionCreate

Describes a root view transition in JavaScript instead of CSS, and returns the two ways to run it.

```ts
viewTransitionCreate(options: ViewTransitionCreateOptions): {
  start: (update: () => void) => void;
  join: () => void;
}
```

| Option     | Type                               | Required | Default |                                            |
| ---------- | ---------------------------------- | -------- | ------- | ------------------------------------------ |
| `duration` | `number`                           | yes      |         | seconds                                    |
| `ease`     | `[number, number, number, number]` | yes      |         | cubic-bézier control points                |
| `old`      | `PropertyIndexedKeyframes`         |          |         | keyframes of `::view-transition-old(root)` |
| `new`      | `PropertyIndexedKeyframes`         |          |         | keyframes of `::view-transition-new(root)` |

Types: `ViewTransitionCreateOptions`.

## Returns

| Field   | Type                           |                                                                                        |
| ------- | ------------------------------ | -------------------------------------------------------------------------------------- |
| `start` | `(update: () => void) => void` | starts a view transition around `update` and animates it                               |
| `join`  | `() => void`                   | animates the view transition already running (`document.activeViewTransition`), if any |

## Behavior

- When the transition is ready, every running `::view-transition*` animation is cancelled, including the browser's default cross-fade, then `old` and `new` are played with `fill: "both"`.
- A layer left out, `old` or `new`, is not animated: its default animation is cancelled like the others.
- `mix-blend-mode` is forced to `normal` on every layer played.
- With `prefers-reduced-motion: reduce` the defaults are still cancelled and nothing is played: the change is instant.
- Without View Transitions support, or on the server, `start` calls `update` directly and `join` does nothing.
- A transition that is skipped or fails to start is ignored silently.

## Example

```ts
const fade = viewTransitionCreate({
  duration: 0.6,
  ease: [0.65, 0, 0.35, 1],
  old: { opacity: [1, 0] },
  new: { opacity: [0, 1] },
});

fade.start(() => setTheme("dark"));
```

`join` is for transitions started elsewhere, such as by a router with view transitions enabled: call it once the transition is running.
