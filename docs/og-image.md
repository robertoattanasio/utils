# og-image

Takes the Open Graph image of a running site: a screenshot of the first screen, written to `public/og/og-image.png`.

```sh
node node_modules/@robertoattanasio/utils/scripts/og-image.js <url> [--wait ms]
```

A project that uses it writes the line in its own `package.json` and runs `npm run og-image`:

```json
"og-image": "node node_modules/@robertoattanasio/utils/scripts/og-image.js http://localhost:1050"
```

Run it from the project root, with the site running.

| Argument |                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `url`    | required, the site running locally, such as `http://localhost:1050`                                                                        |
| `--wait` | milliseconds between opening the page and the screenshot, `8000` by default: long enough for a curtain to leave and the hero to animate in |

## Steps

1. Opens Chrome headless, with a new, empty profile.
2. Sets the viewport to 1600×840 at a device scale of 0.75.
3. Opens `url`, waits `--wait` milliseconds, and takes the screenshot.
4. Writes it to `public/og/og-image.png`, 1200×630, creating `public/og/` if missing, and removes the profile.

## The format

- 1200×630 PNG, 1.91:1: the size Open Graph recommends, used by Facebook, LinkedIn, X (`summary_large_image`), Slack and Discord.
- The page is laid out at 1600×840, the same ratio, and scaled down: the site shows its desktop layout, with its content centred and wide margins, so the crops platforms apply to a preview don't cut it.
- Every site takes it the same way: no option for the size or the viewport.

## Fails when

- It isn't run from a project root, next to `package.json`.
- No URL is given, or `--wait` isn't a number.
- The URL doesn't answer: the dev server isn't running.
- Chrome isn't at `/Applications/Google Chrome.app`. Set `CHROME_PATH` to use another one.

## Notes

- The site's `og:image` points at `/og/og-image.png`.
- A fresh profile means no stored theme: the site shows its default theme.
- Nothing is written if the screenshot fails.
