# cssVariableGet

Reads the computed value of a CSS custom property.

## Signature

```ts
cssVariableGet(name: `--${string}`, element?: Element): string
```

| Parameter | Type                | Default                    |                                 |
| --------- | ------------------- | -------------------------- | ------------------------------- |
| `name`    | `` `--${string}` `` | required                   | the custom property, with `--`  |
| `element` | `Element`           | `document.documentElement` | the element whose style is read |

Returns the value, trimmed. `""` when the property is not set.

## Behavior

- Reads `getComputedStyle`, so it sees inherited and cascaded values.
- On the server returns `""`.

## Example

```ts
const accent = cssVariableGet("--color-accent");
const gap = cssVariableGet("--gap", cardElement);
```
