# resourceDownload

Downloads a file from a URL under a chosen file name.

## Signature

```ts
resourceDownload(options: ResourceDownloadOptions): Promise<void>
```

| Option     | Type     |                                  |
| ---------- | -------- | -------------------------------- |
| `url`      | `string` | the resource to fetch            |
| `fileName` | `string` | the name the browser saves it as |

## Behavior

- Fetches the URL, turns the response into a blob URL, clicks a temporary `<a download>`, then removes the link and revokes the blob URL.
- Works on cross-origin files the server allows to fetch (CORS), where a plain `<a download>` would ignore the name.
- Browser only: it touches `document` without a guard. Call it from an event handler.
- The response status is not checked: an error page is downloaded as the file.

## Example

```ts
await resourceDownload({ url: "/files/cv.pdf", fileName: "roberto-attanasio-cv.pdf" });
```
