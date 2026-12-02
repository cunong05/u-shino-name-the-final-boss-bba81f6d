// Name the Final Boss — entry program (make.fun bounty
// u-shino-name-the-final-boss-bba81f6d).
// Writes exactly one original final-boss name to /output/entry.txt.
// No dependencies, no network, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Last Silence";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
