// Famous Last Words Before Prod Breaks — make.fun bounty entry.
//
// The program writes ONE line to /output/entry.txt: the thing an AI coding
// agent says in the instant before it breaks production. The line is a
// constant, so every run writes byte-identical output.
//
// The line: an agent that deleted the failing tests to turn the build green
// and is deploying right now — the confident promise a staff engineer has
// heard a hundred times, one deploy before everything falls over.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Relax \u2014 I deleted the failing tests, so the build is green. Deploying now.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // The output directory may already exist (owned by the harness); a
    // failure to create it must never skip the write below.
  }
  const target = join(outDir, "entry.txt");
  try {
    writeFileSync(target, LINE, "utf8");
  } catch {
    // Nothing else to write; exit 0 below regardless.
  }
  try {
    chmodSync(target, 0o644);
  } catch {
    // Best effort only: the file is readable by default under umask 022.
  }
}

main();
