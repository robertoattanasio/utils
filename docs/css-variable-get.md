# cssVariableGet

Reads the computed value of a CSS custom property.

```ts
cssVariableGet(name: `--${string}`, element?: Element): string
```

| Option    | Type                | Required | Default                    |                                 |
| --------- | ------------------- | -------- | -------------------------- | ------------------------------- |
| `name`    | `` `--${string}` `` | yes      |                            | the custom property, with `--`  |
| `element` | `Element`           |          | `document.documentElement` | the element whose style is read |

## Returns

The value as a `string`, trimmed. `""` when the property is not set.

## Behavior

- Reads `getComputedStyle`, so it sees inherited and cascaded values.
- On the server returns `""`.

## Example

```ts
const accent = cssVariableGet("--color-accent");
const gap = cssVariableGet("--gap", cardElement);
```
