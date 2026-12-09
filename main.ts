import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// All paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

// One single-line joke about Wi-Fi passwords (1-140 chars, no trailing spaces).
const JOKE =
  "My Wi-Fi password is taped under the router, so guests spend ten minutes typing it wrong while the router judges them in silence.";

function main(): void {
  const line = JOKE.trim();
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error(`Joke must be a single line of 1-140 chars, got ${line.length}.`);
  }

  // Output goes only to $MAKEFUN_OUTPUT_DIR (default /output).
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();

// Keep scriptDir referenced so the path basis stays explicit.
void scriptDir;
