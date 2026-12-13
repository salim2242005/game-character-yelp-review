import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for bite: star-rating energy up front, one concrete hoarding
// habit (99 potions saved "for the final boss"), and a petty punchline
// from the hero who keeps dying with a full backpack.
const review =
  "★☆☆☆☆ He hoards 99 health potions 'for the final boss,' then lets me die with a full backpack. Sir, I am the final boss's lunch.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
console.log(`characters: ${[...review].length}`);
