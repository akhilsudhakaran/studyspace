// Serves dist/ the way the real host does: same redirects, headers, compression and 404 page.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

import { follow } from "./redirects.mjs";
const root = new URL("../dist/", import.meta.url).pathname;
const port = Number(process.env.PORT || 4321);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".webmanifest": "application/manifest+json" };
const headers = Object.fromEntries(readFileSync(join(root, "_headers"), "utf8").split("\n\n")[0].split("\n").slice(1).map((l) => [l.trim().split(": ")[0], l.trim().split(": ").slice(1).join(": ")]));
delete headers["Strict-Transport-Security"]; // this server has no https
const cache = new Map();

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const moved = follow(path);
  if (moved) return res.writeHead(301, { Location: moved }).end();
  let file = join(root, normalize(path)), status = 200;
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) return res.writeHead(308, { Location: path + "/" }).end();
    file = join(file, "index.html");
  }
  if (!existsSync(file)) { file = join(root, "404.html"); status = 404; }
  const ext = extname(file), text = /html|css|js|json|svg|xml|txt/.test(ext);
  const br = text && /\bbr\b/.test(req.headers["accept-encoding"] || "");
  const key = file + br;
  if (!cache.has(key)) cache.set(key, br ? brotliCompressSync(readFileSync(file), { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } }) : readFileSync(file));
  res.writeHead(status, { ...headers, "Content-Type": types[ext] || "application/octet-stream", "Cache-Control": path.startsWith("/_astro/") ? "public, max-age=31536000, immutable" : "no-cache", ...(br && { "Content-Encoding": "br" }) }).end(cache.get(key));
}).listen(port, () => console.log(`http://localhost:${port}`));
