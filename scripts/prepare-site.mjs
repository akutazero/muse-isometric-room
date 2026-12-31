import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");

rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });

for (const name of [
  "index.html",
  "turntable.html",
  "favicon.ico",
  "apple-touch-icon.png",
  "camellia-16.png",
  "camellia-32.png",
  "camellia-48.png",
  "camellia-180.png",
  "camellia-192.png",
]) {
  copyFileSync(join(root, name), join(site, name));
}
