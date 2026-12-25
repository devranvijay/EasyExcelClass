import { calcCell, header, newWorkbook, startHere, style, tab, widths } from "./kit.mjs";

function buildTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [24, 30, 14, 12, 24, 30, 14, 18, 12]);
  header(ws, 1, 1, ["Raw Name", "Raw Email", "City", "Plan", "Clean Name", "Clean Email", "First Name", "Domain", "Duplicate?"]);
  const raw = [
    ["  aarav   sharma ", " AARAV.Sharma@Gmail.com ", "Pune", "Pro"],
    ["DIYA kapoor", "diya.kapoor@outlook.com", "Delhi", "Free"],
    ["  kabir  MEHTA", "Kabir.Mehta@Yahoo.com ", "Mumbai", "Pro"],
    ["meera  IYER ", "MEERA@company.co.in", "Chennai", "Free"],
    ["Aarav Sharma", "aarav.sharma@gmail.com", "Pune", "Pro"],
    ["rohan   GUPTA", " rohan.gupta@gmail.com", "Jaipur", "Pro"],
    ["  SANA khan", "Sana.Khan@Outlook.com", "Hyderabad", "Free"],
    ["diya  Kapoor ", "DIYA.KAPOOR@outlook.com", "Delhi", "Free"],
    ["ishaan   VERMA", "ishaan.v@company.co.in ", "Lucknow", "Pro"],
    ["  tanya  ROY", "Tanya.Roy@Gmail.com", "Kolkata", "Free"],
  ];
  const last = raw.length + 1;
  raw.forEach((row, i) => {
    const r = i + 2;
    row.forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0 });
    });
    const z = i % 2 === 0;
    calcCell(ws, r, 5, answers, z, `PROPER(TRIM(A${r}))`);
    calcCell(ws, r, 6, answers, z, `LOWER(TRIM(B${r}))`);
    calcCell(ws, r, 7, answers, z, `LEFT(E${r},FIND(" ",E${r})-1)`);
    calcCell(ws, r, 8, answers, z, `RIGHT(F${r},LEN(F${r})-FIND("@",F${r}))`);
    calcCell(ws, r, 9, answers, z, `IF(COUNTIF($F$2:$F$${last},F${r})>1,"Duplicate","Unique")`);
  });
}

export default {
  file: "EasyExcelClass-data-cleaning.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "Data Cleaning: Fix a Messy Customer List",
      level: "Beginner to Intermediate",
      goal: "TRIM, PROPER, LOWER, LEFT, FIND, RIGHT, COUNTIF",
      tasks: [
        ["Clean Name: remove extra spaces and fix capitals (column E)", "PROPER(TRIM(cell))"],
        ["Clean Email: lowercase, no spaces (column F)", "LOWER(TRIM(cell))"],
        ["First Name from Clean Name (column G)", 'LEFT(text, FIND(" ", text) - 1)'],
        ["Email domain, the part after @ (column H)", 'RIGHT(text, LEN(text) - FIND("@", text))'],
        ["Flag duplicate customers by Clean Email (column I)", "COUNTIF on the Clean Email column."],
        ["Bonus: select the Clean columns and use Remove Duplicates", "Data tab > Remove Duplicates."],
      ],
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
