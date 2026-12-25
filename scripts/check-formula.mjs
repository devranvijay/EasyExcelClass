// Runnable check for lib/formula.ts. Run: node scripts/check-formula.mjs
import { createEvaluator, formatScalar } from "../lib/formula.ts";

const grid = {
  A1: "Region", B1: "Units",
  A2: "North", B2: "120", A3: "South", B3: "95", A4: "East", B4: "143", A5: "West", B5: "78",
  B6: "=SUM(B2:B5)", B7: "=AVERAGE(B2:B5)", B8: "=MAX(B2:B5)", B9: "=MIN(B2:B5)",
  B10: '=IF(B2>100,"big","small")', B11: '=COUNTIF(A2:A5,"North")', B12: '=SUMIF(A2:A5,"<>West",B2:B5)',
  C2: '=VLOOKUP("East",A2:B5,2,FALSE)', C3: '=PROPER(TRIM("  riya   sharma "))', C4: "=1/0", C5: "=FOO(1)",
  C6: "=B2*2+3^2", C7: "=-2^2", C8: '="a"&"b"&1', C9: "=D9", D9: "=C9", C10: "=ROUND(2.5,0)",
  C11: '=IFERROR(1/0,"x")', C12: "=B2>=100", C13: "=SUM(B2:B5)/COUNT(B2:B5)", C14: "=50%*B2",
  C15: '=LEFT("abcdef",3)&RIGHT("abcdef",2)', C16: '=COUNTIF(B2:B5,">100")', C17: '=LEN(TRIM("  a  b "))',
  C18: "=SUM(B2:B5", C19: '=VLOOKUP("Mars",A2:B5,2,FALSE)', C20: '=SUMIF(A2:A5,"*th",B2:B5)', C21: "=(1+2)*3",
};

const expect = {
  B6: "436", B7: "109", B8: "143", B9: "78", B10: "big", B11: "1", B12: "358", C2: "143", C3: "Riya Sharma",
  C4: "#DIV/0!", C5: "#NAME?", C6: "249", C7: "4", C8: "ab1", C9: "#REF!", D9: "#REF!", C10: "3",
  C11: "x", C12: "TRUE", C13: "109", C14: "60", C15: "abcef", C16: "2", C17: "3", C18: "#VALUE!",
  C19: "#N/A", C20: "215", C21: "9",
};

const get = createEvaluator(grid);
let failed = 0;
for (const [addr, want] of Object.entries(expect)) {
  const got = formatScalar(get(addr));
  if (got !== want) { failed++; console.log(`FAIL ${addr} ${grid[addr]} -> ${got} (want ${want})`); }
}
// every lesson's stored solution must evaluate to its expected value
const { LESSONS } = await import("../lib/lessons.ts");
for (const l of LESSONS) {
  const { initial, challenge } = l.sheet;
  const got = createEvaluator({ ...initial, [challenge.cell]: challenge.solution })(challenge.cell);
  if (got !== challenge.expected) { failed++; console.log(`FAIL lesson ${l.slug}: ${challenge.solution} -> ${formatScalar(got)} (want ${challenge.expected})`); }
}

console.log(failed ? `${failed} failed` : `all ${Object.keys(expect).length} formula checks and ${LESSONS.length} lesson solutions passed`);
process.exit(failed ? 1 : 0);
