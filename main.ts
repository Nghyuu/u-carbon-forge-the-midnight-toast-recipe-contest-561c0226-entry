import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Midnight Miso-Honey Butter Corn Toast — entry 2.
// One slice of bread, four pantry ingredients, five quick steps.

const here = dirname(fileURLToPath(import.meta.url));

const bread = "one thick slice of white bread";

const pantry = [
  "salted butter",
  "white miso",
  "runny honey",
  "sweetcorn",
];

const steps = [
  "Toast the bread until golden and crisp at the edges.",
  "Mash a spoonful of white miso into softened salted butter with a drizzle of runny honey until smooth and glossy.",
  "Spread the miso-honey butter thickly over the hot toast so it melts into the crumb.",
  "Pan-fry the sweetcorn for two minutes until blistered and charred at the edges, then scatter it over the top.",
  "Eat it standing up at midnight — sweet, salty, smoky.",
];

function buildRecipe(): string {
  const title = "Midnight Miso-Honey Butter Corn Toast";
  const intro = `Start with ${bread}, plus just four pantry things: ${pantry.join(", ")}.`;
  const body = steps.map((step, i) => `${i + 1}. ${step}`).join(" ");
  return `${title}\n\n${intro}\n\n${body}`;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const text = buildRecipe();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`recipe is ${text.length} characters, must be 1-600`);
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // File mode is best-effort; the content is what matters.
  }
  void here;
}

main();
