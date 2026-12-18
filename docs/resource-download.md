# resourceDownload

Downloads a file from a URL under a chosen file name.

```ts
resourceDownload(options: ResourceDownloadOptions): Promise<void>
```

| Option     | Type     | Required | Default |                                  |
| ---------- | -------- | -------- | ------- | -------------------------------- |
| `url`      | `string` | yes      |         | the resource to fetch            |
| `fileName` | `string` | yes      |         | the name the browser saves it as |

Types: `ResourceDownloadOptions`.

## Returns

A `Promise<void>` that resolves once the download has been handed to the browser.

## Behavior

- Fetches the URL, turns the response into a blob URL, clicks a temporary `<a download>`, then removes the link and revokes the blob URL.
- Works on cross-origin files the server allows to fetch (CORS), where a plain `<a download>` would ignore the name.
- Call it from an event handler. On the server it does nothing.
- A response that is not ok, such as a 404 or a 500, downloads nothing and rejects the promise with an `Error` that names the URL and the status.
- A fetch that fails, such as a network error or a CORS refusal, rejects the promise.

## Example

```ts
await resourceDownload({ url: "/files/cv.pdf", fileName: "roberto-attanasio-cv.pdf" });
```
