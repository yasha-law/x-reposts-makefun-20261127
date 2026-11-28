// main.ts — entry program for the makefun-x-reposts-02 bounty.
//
// The whole job of this program is deliberately small: take the
// repository's POSTS.json (the list of our X posts) and place an
// unchanged copy of it where the grader looks, in the output dir.
// Before copying, the list is sanity-checked, so a malformed file
// fails loudly here instead of being handed in broken.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository files live: the harness points MAKEFUN_BOT_DIR
// at the repo; when run by hand we just use the working directory.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();

// Where the copy has to land: MAKEFUN_OUTPUT_DIR when set, else /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(repoDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// Bail out with a readable message and a non-zero exit code.
function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

// Read the file as raw bytes so the copy stays exact, byte for byte.
const payload = readFileSync(sourcePath);

// --- Validate the shape the bounty expects: {"posts": [url, ...]} ---
let parsed: unknown;
try {
  parsed = JSON.parse(payload.toString("utf8"));
} catch {
  fail(`${sourcePath} is not valid JSON`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  fail('POSTS.json must hold a "posts" list of 1 to 15 addresses');
}

// Every entry must look like https://x.com/<handle>/status/<id>.
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const item of posts) {
  if (typeof item !== "string" || !postUrl.test(item)) {
    fail(`not an X post address: ${JSON.stringify(item)}`);
  }
}

// --- Copy, unchanged ---
mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, payload);

console.log(`Copied POSTS.json (${posts.length} posts) to ${targetPath}`);
