import { INR_LAKH, calcCell, header, newWorkbook, startHere, style, tab, widths } from "./kit.mjs";

const TENURES = [10, 15, 20, 25, 30];
const RATES = [0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.1, 0.105, 0.11];

function buildTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [34, 18, 3, 14, 14, 14, 14, 14, 14, 3, 8, 16, 14, 14, 16]);

  // Inputs
  header(ws, 1, 1, ["Home loan inputs", "Value"]);
  [
    ["Loan amount", 2500000, INR_LAKH],
    ["Annual interest rate", 0.085, "0.00%"],
    ["Tenure (years)", 20, "0"],
  ].forEach(([label, value, fmt], i) => {
    ws.getCell(2 + i, 1).value = label;
    style(ws.getCell(2 + i, 1), {});
    ws.getCell(2 + i, 2).value = value;
    style(ws.getCell(2 + i, 2), { fmt, align: "right" });
  });

  header(ws, 6, 1, ["Results", "Your answer"]);
  [
    ["Monthly EMI", "PMT(B3/12,B4*12,-B2)", INR_LAKH],
    ["Number of payments", "B4*12", "0"],
    ["Total amount paid", "B7*B8", INR_LAKH],
    ["Total interest paid", "B9-B2", INR_LAKH],
    ["Interest as % of the loan", "B10/B2", "0.0%"],
    ["Loan you can afford with a ₹40,000 EMI", "PV(B3/12,B4*12,-40000)", INR_LAKH],
  ].forEach(([label, formula, fmt], i) => {
    ws.getCell(7 + i, 1).value = label;
    style(ws.getCell(7 + i, 1), { zebra: i % 2 === 0 });
    calcCell(ws, 7 + i, 2, answers, i % 2 === 0, formula, fmt);
  });

  // Two-way table: EMI by rate and tenure
  header(ws, 1, 4, ["Rate \\ Tenure", ...TENURES]);
  TENURES.forEach((_, i) => (ws.getCell(1, 5 + i).numFmt = '0" yrs"'));
  RATES.forEach((rate, i) => {
    const r = 2 + i;
    ws.getCell(r, 4).value = rate;
    style(ws.getCell(r, 4), { zebra: i % 2 === 0, fmt: "0.0%", align: "center" });
    TENURES.forEach((_, j) => {
      const col = 5 + j;
      const letter = String.fromCharCode(64 + col);
      calcCell(ws, r, col, answers, i % 2 === 0, `PMT($D${r}/12,${letter}$1*12,-$B$2)`, INR_LAKH);
    });
  });

  // First 12 months of the loan
  header(ws, 1, 11, ["Month", "Opening balance", "Interest", "Principal", "Closing balance"]);
  for (let m = 1; m <= 12; m++) {
    const r = 1 + m;
    ws.getCell(r, 11).value = m;
    style(ws.getCell(r, 11), { zebra: m % 2 === 1, align: "center" });
    const z = m % 2 === 1;
    calcCell(ws, r, 12, answers, z, m === 1 ? "$B$2" : `O${r - 1}`, INR_LAKH);
    calcCell(ws, r, 13, answers, z, `L${r}*$B$3/12`, INR_LAKH);
    calcCell(ws, r, 14, answers, z, `$B$7-M${r}`, INR_LAKH);
    calcCell(ws, r, 15, answers, z, `L${r}-N${r}`, INR_LAKH);
  }
}

export default {
  file: "EasyExcelClass-what-if-loan-emi.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "What-If Analysis: Home Loan EMI",
      level: "Intermediate to Advanced",
      goal: "PMT, PV, mixed references, two-way tables, Goal Seek",
      tasks: [
        ["Monthly EMI for the loan in B2:B4 (B7)", "PMT(rate/12, years*12, -amount)"],
        ["Total amount paid, total interest, and interest as % of the loan (B9:B11)", "EMI × payments, then subtract the loan."],
        ["Fill the EMI table for every rate and tenure (E2:I10)", "One formula with mixed references: $D2 and E$1."],
        ["Build the first 12 months: opening, interest, principal, closing (K:O)", "Interest = opening × rate / 12. Principal = EMI − interest."],
        ["Use Goal Seek: change B2 so the EMI becomes ₹40,000", "Data > What-If Analysis > Goal Seek."],
        ["Check Goal Seek against the PV formula in B12", "Both should match."],
      ],
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
