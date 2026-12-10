// Baccarat Rouge 540: Write the Home Recipe
// make.fun competition u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
// Writes one short DIY recipe recreating the Baccarat Rouge 540 scent at home
// from its public notes to /output/entry.txt (or ./output/entry.txt
// when /output is not writable locally). No network, no secrets, no inputs.
// Original inspired-by blend: saffron and jasmine on top, amberwood and
// ambergris in the heart, fir balsam, cedar, sugar cane, ambroxan and
// oakmoss in the base. 61 drops is about 3 ml of concentrate; diluting
// with 12 ml of perfumer's alcohol makes 15 ml at 20% (eau de parfum).

import { mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const ENTRY = `BR540 at Home — 15 ml EDP

Concentrate (3 ml, 20 ml amber bottle): saffron 1% tincture, 8 drops; jasmine sambac absolute, 10 drops; amberwood 10% dilution, 12 drops; ambergris tincture 3%, 6 drops; fir balsam absolute, 6 drops; cedarwood Virginia, 6 drops; sugar cane absolute, 3 drops; ambroxan 10% dilution, 8 drops; oakmoss absolute 10% dilution, 2 drops.

Order: base first (cedar, balsam, ambroxan, oakmoss), then heart (amberwood, ambergris), then top (saffron, jasmine) last. Swirl 30 seconds.

Macerate 21 days in a dark cupboard, shaking daily. Dilute with 12 ml perfumer's alcohol for a 20% EDP, rest 48 hours.

Wear: 2 sprays, one on each wrist, never rub. Store upright, cool and dark. It is ready when the sharp alcohol smell is gone and the scent stays sweet-ambery from first spray to drydown. One extra drop of ambroxan turns it metallic — measure twice.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Enforce it here and fail loudly.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(
    `entry length ${chars} characters is outside the 1-1000 gate range`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

let outDir = "/output";
try {
  accessSync(outDir, constants.W_OK);
} catch {
  outDir = join(process.cwd(), "output");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
