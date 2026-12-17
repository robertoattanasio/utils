import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

if (!existsSync(join(root, "package.json"))) {
  console.error("clean: run it from a project root, next to package.json.");
  process.exit(1);
}

const removed = [
  "node_modules",
  "package-lock.json",
  "dist",
  "release",
  ".release",
  ".output",
  ".tanstack",
  ".vite",
].filter((path) => existsSync(join(root, path)));

removed.forEach((path) => rmSync(join(root, path), { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }));

console.log(removed.length ? `Removed ${removed.join(", ")}` : "Nothing to remove");
