// Checks the built site: every internal link and file exists, every address from the old
// WordPress site still leads somewhere, and no template filler has slipped in.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { follow } from "./redirects.mjs";

const dist = new URL("../dist/", import.meta.url).pathname;
const files = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith(".html") && !f.startsWith("pagefind"));
const problems = new Set();
const exists = (path) => existsSync(dist + decodeURIComponent(path) + (path.endsWith("/") ? "index.html" : ""));
const page = (path) => readFileSync(dist + path + "index.html", "utf8");

for (const f of files) {
  const html = readFileSync(dist + f, "utf8");
  const bad = (message) => problems.add(`${f}: ${message}`);

  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const [address, hash] = raw.replace(/&#38;|&amp;/g, "&").split("#");
    const path = address.split("?")[0];
    if (!path) {
      if (hash && !html.includes(`id="${hash}"`)) bad(`no #${hash} on this page`);
    } else if (path.startsWith("/")) {
      if (follow(path)) bad(`${path} goes through a redirect; link straight to ${follow(path)}`);
      else if (!exists(path)) bad(`missing ${path}`);
      else if (hash && !page(path).includes(`id="${hash}"`)) bad(`no #${hash} on ${path}`);
    }
  }
  for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const item of set.split(",")) {
      const path = item.trim().split(" ")[0];
      if (!exists(path)) bad(`missing ${path}`);
    }
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad("needs exactly one h1");
  if (/lorem ipsum|domain\.com|templatekit|9876543210/i.test(html)) bad("template filler text");
}

const old = readFileSync(new URL("old-addresses.txt", import.meta.url), "utf8").trim().split("\n");
for (const path of old) {
  const to = follow(path) ?? path;
  if (!exists(to)) problems.add(`old address ${path} leads nowhere (${to})`);
}

if (problems.size) {
  console.error([...problems].join("\n"));
  process.exit(1);
}
console.log(`check-site: ${files.length} pages and ${old.length} old addresses are fine`);
