import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Inspired-by original from public notes only, not the commercial formula. Makes 25 ml, 20% EDP.
Concentrate, 100 drops (about 5 ml): Iso E Super 26 (amberwood), Ambroxan 10% 18 (ambergris), Hedione 14 (jasmine lift), cedarwood Atlas 10, jasmine sambac absolute 10% 8, ethyl maltol 10% 8 (sugar cane), Safraleine 6 (saffron), fir balsam absolute 6, Amber Xtreme 2, Evernyl 2 (oakmoss substitute). Total 100 drops.
In a 30 ml bottle blend base first: Iso E Super, Ambroxan, cedar, fir balsam, Evernyl, ethyl maltol; then Hedione, jasmine; Safraleine, Amber Xtreme last. Shake 30 seconds, rest 48 hours. Add 20 ml perfumer's alcohol (190-proof): 5/(5+20)=20%. Macerate 14 days cool/dark, shake daily 7 days; test days 7 and 14, wait to day 21 if saffron bites.
Apply 2-3 sprays to neck/wrists; do not rub. Store capped, away from heat/light; use within 12 months. Settled check: at 30 minutes, saffron-jasmine over warm amber wood, not candy alone; if only sweet, more time, not more sprays.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length);
