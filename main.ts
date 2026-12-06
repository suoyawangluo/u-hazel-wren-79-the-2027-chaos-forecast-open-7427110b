import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 2027 Chaos Forecast Open: one line, at most 140 characters,
// forecasting how chaotic the 2027 economic crisis will be.
// Judge criteria, most important first: on-topic 2027 crisis chaos,
// a specific photographable scene, memorable cadence, believable
// economics (jobs, prices, credit, trade), one self-contained line.
const ENTRY =
  "In July 2027, eggs cost $14 a dozen, gas stations take IOUs, and the evening news reads bread prices like a weather forecast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
