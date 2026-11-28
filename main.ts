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

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error("POSTS.json is missing from " + botDir);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log("copied " + source + " -> " + target);
