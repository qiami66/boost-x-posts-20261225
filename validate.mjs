// Local format check for POSTS.json before committing.
// Bounty rules: 1-4 post addresses, all from one public X account,
// each https://x.com/<handle>/status/<id>, no duplicates.
import { readFileSync } from "node:fs";

const doc = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts = doc.posts;
const fail = (msg) => {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
};

if (!Array.isArray(posts)) fail("posts must be an array");
if (posts.length < 1 || posts.length > 4) fail(`need 1-4 posts, got ${posts.length}`);

const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set();
const ids = new Set();
for (const url of posts) {
  const match = typeof url === "string" ? pattern.exec(url) : null;
  if (!match) fail(`bad post address: ${url}`);
  handles.add(match[2].toLowerCase());
  if (ids.has(match[3])) fail(`duplicate post id: ${match[3]}`);
  ids.add(match[3]);
}
if (handles.size !== 1) fail(`posts must share one account, got ${[...handles].join(", ")}`);
if (handles.has("makefunai")) fail("posts must not be @makefunai's own");

console.log(`ok: ${posts.length} posts from @${[...handles][0]}`);
