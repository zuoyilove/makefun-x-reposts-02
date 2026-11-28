// Entry program for the make.fun bounty "makefun-x-reposts-02".
//
// The entry itself lives on X: fifteen quote posts from one public account,
// each tied to a different post of @makefunai. This repository only has to
// hand the house the list of those posts, so the whole job of this program
// is to copy POSTS.json from the repository root into the output directory,
// where the grader reads it. Node 22 standard library only.
//
// Locally the grader's /bot and /output are stood in for by the two
// environment variables MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error("POSTS.json is missing from " + botDir);
  process.exit(1);
}

// Check the list before handing it over: it must be an object whose "posts"
// is an array of 1 to 15 post addresses. A malformed list copied blindly
// would only be refused by the gate later, with no chance to mend it here.
let list: unknown;
try {
  list = JSON.parse(readFileSync(source, "utf8"));
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}
const posts = (list as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  console.error("POSTS.json must name between 1 and 15 posts");
  process.exit(1);
}
for (const address of posts) {
  if (typeof address !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(address)) {
    console.error("not a post address: " + String(address));
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log("copied " + posts.length + " posts: " + source + " -> " + target);
