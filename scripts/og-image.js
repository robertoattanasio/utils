import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const OG_IMAGE = {
  path: "public/og/og-image.png",
  width: 1200,
  height: 630,
  viewport: { width: 1600, height: 840 },
  wait: 8000,
  chrome: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
};

const fail = (message) => {
  console.error(`og-image: ${message}`);
  process.exit(1);
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const reachable = async (url) => {
  try {
    await fetch(url);

    return true;
  } catch {
    return false;
  }
};

const devToolsUrlOf = async (profile) => {
  const file = join(profile, "DevToolsActivePort");

  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (existsSync(file)) {
      const [port] = readFileSync(file, "utf8").split("\n");
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = targets.find((target) => target.type === "page");

      if (page) return page.webSocketDebuggerUrl;
    }

    await sleep(100);
  }

  fail("Chrome didn't open its DevTools port.");
};

const sessionOf = async (socketUrl) => {
  const socket = new WebSocket(socketUrl);
  const pending = new Map();
  let id = 0;

  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve);
    socket.addEventListener("error", reject);
  });

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);

    pending.get(message.id)?.(message);
    pending.delete(message.id);
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      id += 1;
      pending.set(id, (message) =>
        message.error ? reject(new Error(message.error.message)) : resolve(message.result),
      );
      socket.send(JSON.stringify({ id, method, params }));
    });

  return { send, close: () => socket.close() };
};

const root = process.cwd();
const args = process.argv.slice(2);
const url = args.find((arg) => !arg.startsWith("--"));
const waitIndex = args.indexOf("--wait");
const wait = waitIndex === -1 ? OG_IMAGE.wait : Number(args[waitIndex + 1]);
const chrome = process.env.CHROME_PATH ?? OG_IMAGE.chrome;

if (!existsSync(join(root, "package.json"))) fail("run it from a project root, next to package.json.");
if (!url) fail("give the URL of the running site, such as http://localhost:1050.");
if (!Number.isFinite(wait) || wait < 0) fail("--wait takes a number of milliseconds.");
if (!existsSync(chrome)) fail(`Chrome not found at ${chrome}: set CHROME_PATH.`);
if (!(await reachable(url))) fail(`${url} doesn't answer: start the dev server first.`);

const profile = mkdtempSync(join(tmpdir(), "og-image-"));
const browser = spawn(
  chrome,
  ["--headless=new", "--hide-scrollbars", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"],
  { stdio: "ignore" },
);

try {
  const session = await sessionOf(await devToolsUrlOf(profile));

  await session.send("Emulation.setDeviceMetricsOverride", {
    ...OG_IMAGE.viewport,
    deviceScaleFactor: OG_IMAGE.width / OG_IMAGE.viewport.width,
    mobile: false,
  });
  await session.send("Page.navigate", { url });
  await sleep(wait);

  const { data } = await session.send("Page.captureScreenshot", { format: "png" });
  const output = join(root, OG_IMAGE.path);

  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, Buffer.from(data, "base64"));
  session.close();

  console.log(`Wrote ${OG_IMAGE.path}, ${OG_IMAGE.width}×${OG_IMAGE.height}`);
} finally {
  const exited = new Promise((resolve) => browser.once("exit", resolve));

  browser.kill();
  await exited;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
