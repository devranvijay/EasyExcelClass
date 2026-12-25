import { INR, calcCell, header, newWorkbook, seeded, startHere, style, tab, widths } from "./kit.mjs";

const DATE = "dd-mmm-yyyy";
const REGIONS = ["North", "South", "East", "West"];
const PEOPLE = ["Aarav", "Diya", "Kabir", "Meera", "Rohan", "Sana", "Tanvi", "Yash"];
const CATALOG = [
  ["Electronics", "Laptop", 52000], ["Electronics", "Smartphone", 18000], ["Electronics", "Earbuds", 2500],
  ["Furniture", "Office Chair", 6500], ["Furniture", "Desk", 9500], ["Furniture", "Bookshelf", 5200],
  ["Stationery", "Notebook Pack", 450], ["Stationery", "Printer Paper", 380], ["Stationery", "Pen Box", 220],
  ["Appliances", "Air Cooler", 8800], ["Appliances", "Mixer Grinder", 3200], ["Appliances", "Water Purifier", 12500],
];
const N = 240;

function makeRows() {
  const rnd = seeded(11);
  const rows = Array.from({ length: N }, () => {
    const day = Math.floor(rnd() * 181); // 1 Jan to 30 Jun 2026
    const [category, product, price] = CATALOG[Math.floor(rnd() * CATALOG.length)];
    const qty = 1 + Math.floor(rnd() * (price > 20000 ? 3 : 15));
    return {
      date: new Date(Date.UTC(2026, 0, 1 + day)),
      region: REGIONS[Math.floor(rnd() * 4)],
      person: PEOPLE[Math.floor(rnd() * PEOPLE.length)],
      category, product, qty, price, revenue: qty * price,
    };
  });
  rows.sort((a, b) => a.date - b.date);
  return rows;
}

function buildTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [11, 13, 10, 13, 13, 16, 7, 11, 13, 3, 46, 16]);
  header(ws, 1, 1, ["Order ID", "Date", "Region", "Salesperson", "Category", "Product", "Qty", "Unit Price", "Revenue"]);
  makeRows().forEach((o, i) => {
    const r = i + 2;
    [`SO-${5001 + i}`, o.date, o.region, o.person, o.category, o.product, o.qty, o.price, o.revenue].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, fmt: c === 1 ? DATE : c >= 7 ? INR : undefined, align: c === 6 ? "center" : undefined });
    });
  });
  const L = N + 1;
  const rev = `I2:I${L}`;
  header(ws, 1, 11, ["Question (build a PivotTable, then answer)", "Your answer"]);
  [
    ["1. Total revenue", `SUM(${rev})`, INR],
    ["2. Revenue in the West region", `SUMIFS(${rev},C2:C${L},"West")`, INR],
    ["3. Revenue from Electronics", `SUMIFS(${rev},E2:E${L},"Electronics")`, INR],
    ["4. Revenue in March 2026", `SUMIFS(${rev},B2:B${L},">="&DATE(2026,3,1),B2:B${L},"<"&DATE(2026,4,1))`, INR],
    ["5. Average order value", `AVERAGE(${rev})`, INR],
    ["6. Orders worth ₹50,000 or more", `COUNTIF(${rev},">=50000")`, "0"],
    ["7. North region revenue from Electronics", `SUMIFS(${rev},C2:C${L},"North",E2:E${L},"Electronics")`, INR],
    ["8. Which region sold the most?", "INDEX(K13:K16,MATCH(MAX(L13:L16),L13:L16,0))", undefined],
  ].forEach(([label, formula, fmt], i) => {
    ws.getCell(2 + i, 11).value = label;
    style(ws.getCell(2 + i, 11), { zebra: i % 2 === 0 });
    calcCell(ws, 2 + i, 12, answers, i % 2 === 0, formula, fmt);
  });
  if (answers) {
    header(ws, 12, 11, ["Helper: region totals (Pivot: Region × Sum of Revenue)", "Revenue"]);
    REGIONS.forEach((region, i) => {
      ws.getCell(13 + i, 11).value = region;
      style(ws.getCell(13 + i, 11), { zebra: i % 2 === 0 });
      calcCell(ws, 13 + i, 12, true, i % 2 === 0, `SUMIFS(${rev},C2:C${L},K${13 + i})`, INR);
    });
  }
}

export default {
  file: "EasyExcelClass-pivot-table-practice.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "Pivot Table Practice: 240-Order Sales Dataset",
      level: "Intermediate",
      goal: "PivotTables, grouping, slicers, SUMIFS to verify",
      steps: [
        "1.  On the Practice tab, click any data cell and press Ctrl + T to make a Table.",
        "2.  Insert a PivotTable and work through the tasks below.",
        "3.  Answer the 8 questions in the yellow cells, then compare with the Answers tab.",
      ],
      tasks: [
        ["Revenue by Region", "Rows: Region. Values: Sum of Revenue."],
        ["Add Category as columns to compare Region × Category", "Drag Category to Columns."],
        ["Group dates by Month to see the trend", "Right-click a date > Group > Months."],
        ["Add a Salesperson slicer and filter to one person", "PivotTable Analyze > Insert Slicer."],
        ["Show revenue as a percentage of the grand total", "Value Field Settings > Show Values As."],
        ["Find the top 3 products by revenue", "Value filter > Top 10 > set to 3."],
        ["Answer the 8 questions next to the data", "Use the pivot first, then check with SUMIFS."],
      ],
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
