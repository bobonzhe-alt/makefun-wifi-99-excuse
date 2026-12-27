import { mkdirSync, writeFileSync } from "node:fs";

// The router blames a concrete household culprit: the cat.
// Treating the cat's nap as untouchable makes the excuse smug and deadpan.
// The download, not the router, is framed as the one who gave up.
// "Warm loaf" gives the cat a cozy visual shape, so the 99% stall feels deliberate, not broken.
const entry = "At 99%, your cat sat squarely on me like a warm loaf. Moving would've been animal cruelty, so I let your download take the nap instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
