// Generates the free practice workbooks into public/sheets. Run: npm run sheets
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import cleaning from "./sheets/cleaning.mjs";
import formulaBasics from "./sheets/formula-basics.mjs";
import interview from "./sheets/interview.mjs";
import logicDates from "./sheets/logic-dates.mjs";
import lookups from "./sheets/lookups.mjs";
import pivot from "./sheets/pivot.mjs";
import shortcuts from "./sheets/shortcuts.mjs";
import whatIf from "./sheets/whatif.mjs";

const OUT = "public/sheets";
const JOBS = [shortcuts, formulaBasics, logicDates, cleaning, lookups, pivot, whatIf, interview];

mkdirSync(OUT, { recursive: true });
const sizes = {};
for (const job of JOBS) {
  await job.build().xlsx.writeFile(`${OUT}/${job.file}`);
  sizes[job.file] = Math.max(1, Math.round(statSync(`${OUT}/${job.file}`).size / 1024)); // KB, shown in the file list
  console.log("wrote", `${OUT}/${job.file}`);
}
writeFileSync("lib/sheet-sizes.json", `${JSON.stringify(sizes, null, 2)}\n`);
