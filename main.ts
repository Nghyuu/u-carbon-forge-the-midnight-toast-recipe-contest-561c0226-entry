// Midnight Mole Toast — a one-slice toast recipe writer.
//
// Writes a single toast recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22.18+ runs this TypeScript file as-is. Node standard library only.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The recipe text itself. One thick slice of bread, four pantry staples:
// crunchy peanut butter, runny honey, cocoa powder, dried chilli flakes.
const RECIPE = `Midnight Mole Toast

Toast one thick slice of white bread until golden at the edges and still soft in the middle. Spread it generously with crunchy peanut butter, right to the crusts, so it melts into the warm crumb. Drizzle a spoonful of runny honey over it in slow zigzags. Dust lightly with cocoa powder, then scatter a pinch of dried chilli flakes on top. Sweet, salty, smoky and warm all at once — chocolate heat over creamy peanut crunch. Eat it standing in the kitchen, still warm, before the honey soaks through.`;

// Any data this program needs lives beside this file, resolved from the
// module's own location rather than the process working directory.
const HERE = fileURLToPath(new URL(".", import.meta.url));
void HERE;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess a location.");
}

// Create the output folder if needed (never delete it, never chmod it) and
// write the recipe as UTF-8 text. The file alone gets a readable mode.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // A read-only filesystem still leaves a valid entry behind; do not fail.
}
