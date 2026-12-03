// Midnight Cinnamon-Sugar Crunch Toast
// A one-slice, four-ingredient midnight snack: butter, sugar and cinnamon
// over hot toast, finished under the grill until the topping crackles.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE =
  "Midnight Cinnamon-Sugar Crunch Toast\n" +
  "\n" +
  "Toast one thick slice of white bread until golden on both sides. While it is still hot, spread it generously with soft butter so it melts into every crumb. Mix one tablespoon of sugar with half a teaspoon of ground cinnamon, then shower it evenly over the butter. Pop the slice back under the grill for 30 seconds, just until the sugar crackles and the edges caramelise. Let it rest for a minute so the topping sets into a crisp, glassy crunch. Eat it warm, in your hands, over the sink — sweet, buttery, and gone in four bites.";

// The entrypoint lives wherever this file is; paths below are resolved
// from import.meta.url, never from the process working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function safeChmod(path, mode) {
  try {
    chmodSync(path, mode);
  } catch {
    // Best effort only; a failed chmod must never stop the run.
  }
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else.");
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, RECIPE, "utf8");
  safeChmod(outFile, 0o644);
}

main();
