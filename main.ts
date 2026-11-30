import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete donut recipe for 1 kg of high-protein flour (990 chars, gate allows 1-1000).
const RECIPE: string = "1 KG HIGH-PROTEIN DONUTS - 24 rings\nDOUGH: 1000g bread flour, 11g instant yeast, 120g sugar, 18g salt, 2 eggs (100g), 550ml milk (38C), 80g soft butter, 1 tsp vanilla.\n1. Whisk flour, yeast, sugar, salt. Add eggs, milk, vanilla; mix to a shaggy dough. 2. Knead 10 min until smooth and stretchy (windowpane test). Work in butter; knead 3 min. 3. Cover; rise 60-90 min at 24-27C until doubled. 4. Roll 1.5cm; cut 8cm rings, 3cm holes. Rest 10 min. 5. Proof 30-45 min until puffy; poke test: dent springs back slowly. 6. Fry at 175-180C, 60-75 sec a side, 3-4 at a time, till deep gold. Drain 2 min on a rack.\nGLAZES: (a) Vanilla: 200g icing sugar + 60ml milk + 1 tsp vanilla; dip warm donuts. (b) Cinnamon sugar: 150g sugar + 2 tsp cinnamon; toss warm donuts.\nTIPS: 1. Hold oil at 175-180C - cooler oil soaks in; use a thermometer. 2. Don't rush proof 2: under-proofed stays dense, over-proofed collapses. 3. Handle risen rings gently - never re-knead, or the air escapes and they turn tough.";

// Bounty gate: entry must be 1-1000 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function main(): void {
  if (RECIPE.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`);
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
}

main();
