// Entry point for the make.fun Boost X daily bounty
// (boost-x-daily-20261225-2000). The sandbox runs this file with
// Node 22 and no network; it hands POSTS.json, the list of our X
// post addresses, to the output directory for scoring.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(botDir, "POSTS.json");

if (!existsSync(src)) {
  console.error(`missing POSTS.json at ${src}`);
  process.exit(1);
}

const doc = JSON.parse(readFileSync(src, "utf8"));
if (!Array.isArray(doc.posts) || doc.posts.length < 1 || doc.posts.length > 4) {
  console.error("POSTS.json must list 1 to 4 post addresses");
  process.exit(1);
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set();
const ids = new Set();
for (const url of doc.posts) {
  const match = typeof url === "string" ? pattern.exec(url) : null;
  if (!match) {
    console.error(`bad post address: ${url}`);
    process.exit(1);
  }
  handles.add(match[2].toLowerCase());
  if (ids.has(match[3])) {
    console.error(`duplicate post id: ${match[3]}`);
    process.exit(1);
  }
  ids.add(match[3]);
}
if (handles.size !== 1) {
  console.error(`posts must share one account, got ${[...handles].join(", ")}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POSTS.json"));
console.log(`copied POSTS.json (${doc.posts.length} posts) to ${outDir}`);
