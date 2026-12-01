// post-x entrypoint (Node 22, standard library only).
//
// What this entry is: one X post carrying the video. The grader runs this
// file, and its whole job is to hand over POST.json — the pointer to that
// post — so the house can check it. Nothing is printed when it works; every
// failure prints a single line and exits non-zero.
//
// Local rehearsal without the sandbox paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

function describeProblem(value: unknown): string {
  return value instanceof Error ? value.message : String(value);
}

function abort(detail: string): never {
  console.error(detail);
  process.exit(1);
}

function envDir(name: string, fallback: string): string {
  const given = process.env[name];
  return given === undefined || given === '' ? fallback : given;
}

function readPostPointer(botDir: string): { text: string; parsed: unknown } {
  const location = join(botDir, 'POST.json');
  let text: string;
  try {
    text = readFileSync(location, 'utf8');
  } catch (problem) {
    abort(`cannot read POST.json from ${location}: ${describeProblem(problem)}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (problem) {
    abort(`POST.json at ${location} is not JSON: ${describeProblem(problem)}`);
  }
  return { text, parsed };
}

function checkPointerShape(parsed: unknown): void {
  const usable =
    typeof parsed === 'object' &&
    parsed !== null &&
    !Array.isArray(parsed) &&
    typeof (parsed as { url?: unknown }).url === 'string' &&
    ((parsed as { url: string }).url as string).length > 0;
  if (!usable) {
    // An empty object, an array, a null, or a missing/blank url would all
    // parse cleanly yet point at no post. Stop here instead of handing the
    // house a pointer it cannot follow.
    abort('POST.json must name the post: a JSON object with a non-empty "url" string');
  }
}

function publishPointer(outDir: string, text: string): void {
  const destination = join(outDir, 'POST.json');
  const staging = join(outDir, `.POST.json.staging-${process.pid}`);
  try {
    writeFileSync(staging, text);
    renameSync(staging, destination);
  } catch (problem) {
    abort(`cannot publish POST.json to ${destination}: ${describeProblem(problem)}`);
  }
}

function main(): void {
  const botDir = resolve(envDir('MAKEFUN_BOT_DIR', '/bot'));
  const outDir = resolve(envDir('MAKEFUN_OUTPUT_DIR', '/output'));
  try {
    mkdirSync(outDir, { recursive: true });
  } catch (problem) {
    abort(`cannot prepare the output directory ${outDir}: ${describeProblem(problem)}`);
  }
  if (!existsSync(join(botDir, 'POST.json'))) {
    abort(`no POST.json found in ${botDir}`);
  }
  const { text, parsed } = readPostPointer(botDir);
  checkPointerShape(parsed);
  publishPointer(outDir, text);
}

main();
