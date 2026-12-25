import { INR, calcCell, header, newWorkbook, startHere, style, tab, widths } from "./kit.mjs";

function buildTab(wb, answers) {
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

export default {
  file: "EasyExcelClass-lookup-mastery.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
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
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
