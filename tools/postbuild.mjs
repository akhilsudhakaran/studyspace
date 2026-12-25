// Runs after the build. Writes the security headers, caching rules and redirects into dist/
// in the two formats hosts understand: _headers + _redirects (Cloudflare Pages, Netlify)
// and .htaccess (Apache / cPanel hosting).
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { loadEnv } from "vite";
import { pattern, redirects, target } from "./redirects.mjs";

const dist = new URL("../dist/", import.meta.url);
const html = readFileSync(new URL("index.html", dist), "utf8");
// Allow exactly the inline scripts we ship (the one that sets the theme before first paint).
const hashes = [...html.matchAll(/<script(?![^>]*(?:src=|ld\+json))[^>]*>([\s\S]*?)<\/script>/g)]
  .map(([, code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`);
const endpoint = process.env.PUBLIC_FORM_ENDPOINT || loadEnv("production", process.cwd(), "PUBLIC_").PUBLIC_FORM_ENDPOINT;
const form = endpoint ? " " + new URL(endpoint).origin : "";
const ga = "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'wasm-unsafe-eval' ${[...new Set(hashes)].join(" ")} https://*.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${ga}`,
  `connect-src 'self' ${ga}${form}`,
  "frame-src https://www.google.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join("; ");
const headers = {
  "Content-Security-Policy": csp,
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};
const forever = "public, max-age=31536000, immutable";

writeFileSync(new URL("_headers", dist), `/*\n${Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n\n/_astro/*\n  Cache-Control: ${forever}\n`);
writeFileSync(new URL("_redirects", dist), redirects.map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n");

// Apache matches without the leading slash.
const rule = ([from, to]) => `RewriteRule ${pattern(from).replace("^/", "^")} ${target(from, to)} [R=301,L]`;
writeFileSync(new URL(".htaccess", dist), `# Written by tools/postbuild.mjs. Do not edit here.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddType image/webp .webp
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest
AddType application/wasm .wasm

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^ https://mystudyspace.org%{REQUEST_URI} [R=301,L]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://mystudyspace.org%{REQUEST_URI} [R=301,L]
${redirects.map(rule).join("\n")}
</IfModule>

<IfModule mod_headers.c>
${Object.entries(headers).map(([k, v]) => `Header always set ${k} "${v}"`).join("\n")}
Header set Cache-Control "public, max-age=0, must-revalidate"
<FilesMatch "\\.(webp|jpg|png|svg|woff2)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>
`);
// Everything in _astro/ has its content in its name, so browsers may keep it for good.
writeFileSync(new URL("_astro/.htaccess", dist), `<IfModule mod_headers.c>\nHeader set Cache-Control "${forever}"\n</IfModule>\n`);
console.log(`postbuild: ${redirects.length} redirects, ${hashes.length} inline script(s) allowed`);
