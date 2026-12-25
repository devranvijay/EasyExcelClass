// Generates the free practice workbooks into public/sheets. Run: npm run sheets
import ExcelJS from "exceljs";
import { mkdirSync } from "node:fs";

const OUT = "public/sheets";
const GREEN = "FF107C41";
const TINT = "FFEAF6EF";
const INPUT = "FFFFF4C2";
const INK = "FF1D1D1F";
const MUTED = "FF6E6E73";
const YOUTUBE = "https://www.youtube.com/@EasyExcelClass";
const INSTAGRAM = "https://www.instagram.com/easyexcelclass/";
const INR = "[$₹-4009]#,##0";

const thin = { style: "thin", color: { argb: "FFD9DEDB" } };
const box = { top: thin, left: thin, bottom: thin, right: thin };
const font = (extra = {}) => ({ name: "Calibri", size: 11, color: { argb: INK }, ...extra });

function header(ws, row, startCol, labels) {
  labels.forEach((text, i) => {
    const c = ws.getCell(row, startCol + i);
    c.value = text;
    c.font = font({ bold: true, color: { argb: "FFFFFFFF" } });
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: GREEN } };
    c.alignment = { vertical: "middle", horizontal: "center" };
    c.border = box;
  });
  ws.getRow(row).height = 24;
}

function style(cell, { zebra, input, fmt, align } = {}) {
  cell.border = box;
  cell.font = font();
  if (fmt) cell.numFmt = fmt;
  if (align) cell.alignment = { horizontal: align };
  if (input) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: INPUT } };
  else if (zebra) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: TINT } };
}

/** A formula cell: empty yellow input on Practice, live formula on Answers. */
function calcCell(ws, r, col, answers, zebra, formula, fmt) {
  const cell = ws.getCell(r, col);
  cell.value = answers ? { formula } : null;
  style(cell, { input: !answers, zebra: answers && zebra, fmt });
}

const widths = (ws, list) => list.forEach((w, i) => (ws.getColumn(i + 1).width = w));

function newWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EasyExcelClass";
  wb.calcProperties.fullCalcOnLoad = true; // Excel computes the Answers formulas on open
  return wb;
}

function startHere(wb, { title, level, goal, tasks }) {
  const ws = wb.addWorksheet("Start Here", { views: [{ showGridLines: false }] });
  widths(ws, [4, 6, 62, 46]);
  ws.mergeCells("B2:D2");
  ws.getCell("B2").value = "EasyExcelClass";
  ws.getCell("B2").font = font({ size: 12, bold: true, color: { argb: GREEN } });
  ws.mergeCells("B3:D3");
  ws.getCell("B3").value = title;
  ws.getCell("B3").font = font({ size: 24, bold: true });
  ws.getRow(3).height = 36;
  ws.mergeCells("B4:D4");
  ws.getCell("B4").value = `${level}  ·  ${goal}`;
  ws.getCell("B4").font = font({ color: { argb: MUTED } });

  ws.getCell("B6").value = "How to use";
  ws.getCell("B6").font = font({ size: 13, bold: true });
  [
    "1.  Open the Practice tab. Yellow cells are yours to fill.",
    "2.  Work through the tasks below, one at a time.",
    "3.  Stuck? Check the Answers tab, then watch the lesson on YouTube.",
  ].forEach((t, i) => {
    ws.mergeCells(`B${7 + i}:D${7 + i}`);
    ws.getCell(`B${7 + i}`).value = t;
    ws.getCell(`B${7 + i}`).font = font();
  });

  header(ws, 11, 2, ["#", "Task", "Hint"]);
  tasks.forEach(([task, hint], i) => {
    const r = 12 + i;
    [i + 1, task, hint].forEach((v, k) => {
      const cell = ws.getCell(r, 2 + k);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0 });
      cell.alignment = { wrapText: true, vertical: "middle", horizontal: k === 0 ? "center" : "left" };
    });
    ws.getRow(r).height = 30;
  });

  const end = 12 + tasks.length + 1;
  ws.getCell(end, 2).value = "Free lessons";
  ws.getCell(end, 2).font = font({ bold: true });
  ws.getCell(end, 3).value = { text: "YouTube: @EasyExcelClass", hyperlink: YOUTUBE };
  ws.getCell(end + 1, 3).value = { text: "Instagram: @easyexcelclass", hyperlink: INSTAGRAM };
  [ws.getCell(end, 3), ws.getCell(end + 1, 3)].forEach((c) => {
    c.font = font({ color: { argb: GREEN }, underline: true });
  });
}

/** Deterministic pseudo-random so regenerated files are identical. */
function seeded(n) {
  let s = n;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

const tab = (wb, answers) =>
  wb.addWorksheet(answers ? "Answers" : "Practice", { views: [{ state: "frozen", ySplit: 1 }] });

/* ---------- 1. Formula basics ---------- */
function formulaBasicsTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [11, 11, 16, 14, 9, 12, 13, 14, 16, 12, 3, 34, 16]);
  header(ws, 1, 1, ["Order ID", "Region", "Salesperson", "Product", "Units", "Unit Price", "Target", "Revenue", "Status", "Bonus"]);

  const rnd = seeded(7);
  const regions = ["North", "South", "East", "West"];
  const people = ["Aarav", "Diya", "Kabir", "Meera", "Rohan", "Sana"];
  const products = [["Keyboard", 450], ["Monitor", 7999], ["Mouse", 350], ["Headset", 1799], ["Webcam", 2499]];
  const N = 20;
  const last = N + 1;
  for (let i = 0; i < N; i++) {
    const r = i + 2;
    const [product, price] = products[Math.floor(rnd() * products.length)];
    const units = 30 + Math.floor(rnd() * 120);
    const target = Math.round((units * price * (0.8 + rnd() * 0.45)) / 500) * 500;
    const person = people[Math.floor(rnd() * people.length)];
    [`ORD-${1001 + i}`, regions[i % 4], person, product, units, price, target].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, fmt: c === 5 || c === 6 ? INR : undefined, align: c === 4 ? "center" : undefined });
    });
    const z = i % 2 === 0;
    calcCell(ws, r, 8, answers, z, `E${r}*F${r}`, INR);
    calcCell(ws, r, 9, answers, z, `IF(H${r}>=G${r},"Target met","Below target")`);
    calcCell(ws, r, 10, answers, z, `IF(H${r}>=G${r},H${r}*5%,0)`, INR);
  }
  header(ws, 1, 12, ["Summary", "Your answer"]);
  [
    ["Total revenue", `SUM(H2:H${last})`, INR],
    ["Average units per order", `AVERAGE(E2:E${last})`, "0.0"],
    ["Highest order revenue", `MAX(H2:H${last})`, INR],
    ["Orders with 100+ units", `COUNTIF(E2:E${last},">=100")`, "0"],
    ["Targets met", `COUNTIF(I2:I${last},"Target met")`, "0"],
    ["North region revenue", `SUMIF(B2:B${last},"North",H2:H${last})`, INR],
  ].forEach(([label, formula, fmt], i) => {
    ws.getCell(2 + i, 12).value = label;
    style(ws.getCell(2 + i, 12), { zebra: i % 2 === 0 });
    calcCell(ws, 2 + i, 13, answers, i % 2 === 0, formula, fmt);
  });
}

/* ---------- 2. Lookups ---------- */
function lookupsTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [10, 20, 16, 13, 3, 3, 12, 22, 16, 14]);
  header(ws, 1, 1, ["Emp ID", "Name", "Department", "Salary"]);
  const staff = [
    ["Aditi Verma", "Finance", 62000], ["Rahul Nair", "Sales", 48000], ["Priya Singh", "HR", 55000],
    ["Karan Mehta", "IT", 78000], ["Neha Gupta", "Finance", 66000], ["Vikram Rao", "Operations", 52000],
    ["Anjali Das", "Sales", 45000], ["Sameer Khan", "IT", 82000], ["Pooja Iyer", "HR", 58000],
    ["Manish Jain", "Operations", 50000], ["Tara Bose", "Finance", 71000], ["Arjun Pillai", "IT", 69000],
  ];
  staff.forEach(([name, dept, sal], i) => {
    [`E${101 + i}`, name, dept, sal].forEach((v, c) => {
      const cell = ws.getCell(i + 2, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, fmt: c === 3 ? INR : undefined });
    });
  });
  const last = staff.length + 1;
  const table = `$A$2:$D$${last}`;
  header(ws, 1, 7, ["Look up ID", "Name", "Department", "Salary"]);
  ["E108", "E103", "E111", "E999", "E105", "E102", "E110"].forEach((id, i) => {
    const r = i + 2;
    ws.getCell(r, 7).value = id;
    style(ws.getCell(r, 7), { zebra: i % 2 === 0, align: "center" });
    const z = i % 2 === 0;
    calcCell(ws, r, 8, answers, z, `IFERROR(VLOOKUP($G${r},${table},2,FALSE),"Not found")`);
    calcCell(ws, r, 9, answers, z, `IFERROR(VLOOKUP($G${r},${table},3,FALSE),"Not found")`);
    calcCell(ws, r, 10, answers, z, `IFERROR(_xlfn.XLOOKUP($G${r},$A$2:$A$${last},$D$2:$D$${last}),"Not found")`, INR);
  });
}

/* ---------- 3. Data cleaning ---------- */
function cleaningTab(wb, answers) {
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

const JOBS = [
  {
    file: "EasyExcelClass-formula-basics.xlsx",
    tab: formulaBasicsTab,
    start: {
      title: "Formula Basics: Sales Report",
      level: "Beginner",
      goal: "SUM, AVERAGE, IF, COUNTIF, SUMIF, MAX",
      tasks: [
        ["Revenue per order (Units × Unit Price) in column H", "Multiply two cells, then fill down."],
        ["Show Target met or Below target in column I", "IF(revenue >= target, ..., ...)"],
        ["Bonus of 5% of revenue, only when the target is met (column J)", "IF with a calculation inside."],
        ["Total revenue, average units, highest revenue", "SUM, AVERAGE, MAX on the ranges."],
        ["Count orders with 100 or more units", 'COUNTIF(range, ">=100")'],
        ["Count targets met, and total revenue of the North region", "COUNTIF and SUMIF."],
      ],
    },
  },
  {
    file: "EasyExcelClass-lookup-mastery.xlsx",
    tab: lookupsTab,
    start: {
      title: "Lookup Mastery: VLOOKUP & XLOOKUP",
      level: "Intermediate",
      goal: "VLOOKUP, XLOOKUP, IFERROR, absolute references",
      tasks: [
        ["Find each employee's Name from their ID (column H)", "VLOOKUP(ID, table, 2, FALSE). Lock the table with $."],
        ["Find the Department (column I)", "Same formula, different column number."],
        ["Find the Salary with XLOOKUP (column J)", "XLOOKUP(ID, ID column, Salary column)."],
        ["One ID does not exist. Show Not found instead of an error", "Wrap the formula in IFERROR."],
        ["Why FALSE? Try TRUE on one row and see what breaks", "FALSE means exact match."],
      ],
    },
  },
  {
    file: "EasyExcelClass-data-cleaning.xlsx",
    tab: cleaningTab,
    start: {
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
    },
  },
];

mkdirSync(OUT, { recursive: true });
for (const job of JOBS) {
  const wb = newWorkbook();
  startHere(wb, job.start);
  job.tab(wb, false);
  job.tab(wb, true);
  await wb.xlsx.writeFile(`${OUT}/${job.file}`);
  console.log("wrote", `${OUT}/${job.file}`);
}
