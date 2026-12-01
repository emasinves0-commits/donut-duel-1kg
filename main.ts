import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete donut recipe for 1 kg of high-protein flour (988 chars, gate allows 1-1000).
const RECIPE: string = "TANGZHONG COLD-FERMENT DONUTS - 24 rings\nDOUGH 57% hydration: 1000g bread flour (50g for tangzhong), 470g milk (250g for tangzhong), 10g yeast, 120g sugar, 18g salt, 2 eggs 100g, 80g butter.\n1. Tangzhong: whisk 50g flour + 250g milk to 65C, thick; cool. 2. Mix 950g flour, yeast, sugar, salt; add eggs, 220g milk 38C, tangzhong. 3. Knead 10 min; add butter, knead 8 min to windowpane. 4. Rise 60 min at 26C; chill 12-16h at 4C. 5. Roll 1.5cm, cut 8cm rings, rest 10 min. 6. Proof 45 min at 26-28C until doubled; poke test: springs back slowly. 7. Fry 175C, 60-75 sec a side, 3-4 at a time, deep gold, shattering crisp shell; drain 2 min.\nGLAZES: (a) Brown-butter maple: 120g brown butter, 200g icing sugar, 60ml maple. (b) Dark-choc espresso: 200g dark chocolate, 60ml espresso, 40g butter.\nTIPS: 1. Tangzhong + cold ferment lock in moisture, deep flavour, custard-soft for days. 2. Hold oil at 175C - cooler oil soaks in; use a thermometer. 3. Fry only doubled rings, or they stay dense.";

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
