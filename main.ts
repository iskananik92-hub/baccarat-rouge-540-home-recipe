import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Baccarat Rouge 540 at home, an inspired-by blend: 25ml at 20%.

Perfumery supplier: ambroxan (ambergris-like), amberwood (Norlimbanol), Evernyl (oakmoss substitute), ethyl maltol (sugar-cane sweetness), fir balsam and jasmine absolutes, cedarwood oil, perfumer's alcohol; saffron from a grocer. Steep 0.1g saffron in 10ml alcohol 7 days; make 10% stocks of ambroxan, ethyl maltol, Evernyl, jasmine and Norlimbanol.

Blend 100 drops (5ml): ambroxan 28, ethyl maltol 14, cedarwood 14, amberwood 12, saffron tincture 10, jasmine 8, fir balsam 8, Evernyl 6. Order: Evernyl, cedar, fir; then ambroxan, amberwood, ethyl maltol; jasmine and saffron last. Add 20ml perfumer's alcohol: 5 + 20 = 25ml, wearable 20%.

Macerate sealed, dark, 21 days; shake daily week 1; blotter-test days 7, 14, 21. Day 3 smells of burnt sugar; by day 21, warm amber. Patch-test first (oakmoss types allergenic); 2 sprays max; store cool/dark. One spray on wool should last till morning.`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
