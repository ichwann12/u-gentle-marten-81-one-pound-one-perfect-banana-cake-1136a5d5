// SPDX-License-Identifier: MIT
// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the recipe text to <output>/entry.txt (1-1000 UTF-8 chars).
// The output directory is MAKEFUN_OUTPUT_DIR when set, else /output.
// The grader runs this program from any working directory, so nothing
// here depends on process.cwd(): the recipe lives in this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE POUND, ONE PERFECT BANANA CAKE
1 lb (454 g) each: flour, butter, sugar, eggs (9 large), very ripe bananas (3 large, peeled); 1 tsp baking soda, 1 tsp vanilla, pinch of salt.

Heat oven to 175°C (350°F); grease and line a 9x5 in loaf tin.
Mash bananas almost smooth; lumps keep flavour loud. Cream butter and sugar 3 min until pale and fluffy. Beat in the eggs one at a time, then the vanilla. Fold in flour, soda and salt, then bananas, just until no dry streaks show.
Bake 55-65 min until deep gold; a skewer comes out with moist crumbs, not wet batter. Cool 10 min in the tin, then on a rack. Eat warm: damp crumb, caramel edges, banana in every bite.

VARIATIONS: (1) Add 100 g dark-chocolate chips. (2) Swap half the sugar for brown sugar + 1 tsp cinnamon.

TIPS: Use bananas black-freckled all over; under-ripe fruit bakes bland. Don't overmix once the flour is in, or the crumb turns tough. If the top browns early, tent with foil; the centre needs its full time.
`;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const text = RECIPE.trimEnd() + "\n";
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  // The brief requires all five one-pound ingredients, an oven
  // temperature, and the variations and tips sections. Fail loudly
  // instead of submitting a recipe a later edit silently broke.
  const lower = text.toLowerCase();
  for (const needed of ["flour", "butter", "sugar", "eggs", "bananas", "175", "variations", "tips"]) {
    if (!lower.includes(needed)) {
      throw new Error(`entry.txt is missing required content: ${needed}`);
    }
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${target} (${chars} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
}

main();
