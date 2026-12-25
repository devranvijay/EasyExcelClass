import { INR, calcCell, header, newWorkbook, seeded, startHere, style, tab, widths } from "./kit.mjs";

function buildTab(wb, answers) {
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

export default {
  file: "EasyExcelClass-formula-basics.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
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
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
