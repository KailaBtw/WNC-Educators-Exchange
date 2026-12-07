// Post-build checks for the static site in dist/.
// Usage: npm run build && npm run check
// Set CHECK_BASE=/WNC-Educators-Exchange/ when checking a project-Pages build (CUSTOM_DOMAIN=0).

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const distDir = join(process.cwd(), "dist");
const base = (process.env.CHECK_BASE || "/").replace(/\/?$/, "/");

/** Strings that must not appear anywhere in built HTML (retired Nov 13 registration/schedule UI). */
const bannedStrings = ["novera.events", "Register for Nov", "Day at a glance"];

if (!existsSync(distDir)) {
  console.error("dist/ not found — run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const htmlFiles = walk(distDir).filter((file) => file.endsWith(".html"));
const pageIds = new Map();
const failures = [];

function idsFor(file) {
  if (!pageIds.has(file)) {
    const html = readFileSync(file, "utf8");
    pageIds.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return pageIds.get(file);
}

/** Map a root-relative URL path to the built file that serves it, or null. */
function resolveTarget(urlPath) {
  if (!urlPath.startsWith(base)) return null;
  const local = decodeURIComponent(urlPath.slice(base.length));
  const candidates = [
    join(distDir, local),
    join(distDir, local, "index.html"),
    join(distDir, `${local.replace(/\/$/, "")}.html`),
  ];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const page = relative(distDir, file).split(sep).join("/");

  for (const banned of bannedStrings) {
    if (html.includes(banned)) failures.push(`${page}: contains banned string "${banned}"`);
  }

  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const value = raw.replace(/&amp;/g, "&");
    if (!value || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(value)) continue;

    const [pathAndQuery, hash] = value.split("#");
    const urlPath = pathAndQuery.split("?")[0];

    if (!urlPath) {
      if (attr === "href" && hash && !idsFor(file).has(hash)) {
        failures.push(`${page}: in-page anchor "#${hash}" has no matching id`);
      }
      continue;
    }

    if (!urlPath.startsWith("/")) continue;

    const target = resolveTarget(urlPath);
    if (!target) {
      failures.push(`${page}: broken ${attr} "${value}"`);
      continue;
    }
    if (attr === "href" && hash && target.endsWith(".html") && !idsFor(target).has(hash)) {
      failures.push(`${page}: anchor "${value}" has no matching id on target page`);
    }
  }
}

if (failures.length) {
  console.error(`check-dist: ${failures.length} problem(s) in ${htmlFiles.length} pages`);
  for (const line of failures) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(`check-dist: OK — ${htmlFiles.length} pages, no banned strings or broken internal links`);
