// Entry program for the post-x-the-agent-builds-a-game bounty (Node 22, stdlib only).
//
// The entry itself is an X post carrying the video: this program's only job is to
// copy POST.json from the repository root into the output directory, where the
// house reads it and checks the post. It prints nothing on success.
//
// Outside the grader's sandbox, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Plain-JavaScript error text: no TypeScript-only syntax anywhere in this
// file, so a stock `node main.ts` runs it as-is.
function errText(err) {
  return err instanceof Error ? err.message : String(err);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  fail(`could not create the output directory ${OUTPUT_DIR}: ${errText(err)}`);
}

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// Read and parse are separate steps with separate messages: a missing file
// is not "bad JSON", and a parse error is not a missing file.
let raw;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  fail(`could not read POST.json at ${source}: ${errText(err)}`);
}

let post;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${errText(err)}`);
}

// Refuse to hand the house a file it cannot use: POST.json must be a JSON
// object carrying the post's URL in a non-empty string `url` field. A bare
// `null`, `[]` or `{}` parses fine but names no post, so it fails here
// instead of silently shipping an invalid entry.
if (
  typeof post !== 'object' ||
  post === null ||
  Array.isArray(post) ||
  typeof post.url !== 'string' ||
  post.url.length === 0
) {
  fail('POST.json must be a JSON object with a non-empty string "url" field');
}

// Publish atomically: write the validated bytes to a temp file beside the
// target, then rename over the target, so the house never reads a
// half-copied POST.json if the run dies mid-write.
const tmp = join(OUTPUT_DIR, `.POST.json.tmp-${process.pid}`);
try {
  writeFileSync(tmp, raw);
  renameSync(tmp, target);
} catch (err) {
  fail(`could not write POST.json to ${target}: ${errText(err)}`);
}
