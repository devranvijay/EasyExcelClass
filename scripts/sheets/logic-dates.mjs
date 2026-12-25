import { INR, calcCell, header, newWorkbook, startHere, style, tab, widths } from "./kit.mjs";

const DATE = "dd-mmm-yyyy";
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));

const STAFF = [
  ["Aditi Verma", "Finance", utc(2019, 7, 1), 5, 6, 62000],
  ["Rahul Nair", "Sales", utc(2021, 3, 15), 4, 12, 48000],
  ["Priya Singh", "HR", utc(2022, 11, 7), 3, 9, 55000],
  ["Karan Mehta", "IT", utc(2018, 1, 22), 5, 4, 78000],
  ["Neha Gupta", "Finance", utc(2023, 5, 2), 2, 20, 46000],
  ["Vikram Rao", "Operations", utc(2020, 9, 14), 4, 15, 52000],
  ["Anjali Das", "Sales", utc(2026, 6, 1), 3, 2, 40000],
  ["Sameer Khan", "IT", utc(2017, 12, 4), 4, 8, 82000],
  ["Pooja Iyer", "HR", utc(2024, 2, 19), 3, 19, 50000],
  ["Manish Jain", "Operations", utc(2021, 8, 30), 2, 11, 47000],
  ["Tara Bose", "Finance", utc(2016, 4, 11), 5, 7, 91000],
  ["Arjun Pillai", "IT", utc(2025, 10, 6), 4, 5, 58000],
  ["Ritika Sen", "Sales", utc(2022, 1, 17), 3, 13, 51000],
  ["Dev Malhotra", "IT", utc(2020, 6, 8), 1, 22, 64000],
];

function buildTab(wb, answers) {
  const ws = tab(wb, answers);
  widths(ws, [9, 16, 13, 13, 8, 9, 12, 11, 11, 12, 13, 14, 13, 3, 30, 16]);
  header(ws, 1, 1, ["Emp ID", "Name", "Department", "Join Date", "Rating", "Leaves Taken", "Salary", "Years of Service", "Level", "Increment %", "New Salary", "Next Anniversary", "Leave Check"]);
  const last = STAFF.length + 1;
  STAFF.forEach(([name, dept, join, rating, leaves, salary], i) => {
    const r = i + 2;
    [`E${201 + i}`, name, dept, join, rating, leaves, salary].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, fmt: c === 3 ? DATE : c === 6 ? INR : undefined, align: c === 4 || c === 5 ? "center" : undefined });
    });
    const z = i % 2 === 0;
    calcCell(ws, r, 8, answers, z, `DATEDIF(D${r},$P$2,"Y")`, "0");
    calcCell(ws, r, 9, answers, z, `IF(H${r}>=5,"Senior",IF(H${r}>=2,"Mid","Junior"))`);
    calcCell(ws, r, 10, answers, z, `IF(AND(E${r}>=4,H${r}>=1),10%,IF(E${r}>=3,5%,0))`, "0%");
    calcCell(ws, r, 11, answers, z, `G${r}*(1+J${r})`, INR);
    calcCell(ws, r, 12, answers, z, `EDATE(D${r},12*(H${r}+1))`, DATE);
    calcCell(ws, r, 13, answers, z, `IF(F${r}>$P$3,"Review","OK")`);
  });

  header(ws, 1, 15, ["Setting", "Value"]);
  ws.getCell(2, 15).value = "As-of date";
  ws.getCell(2, 16).value = utc(2026, 12, 31);
  ws.getCell(3, 15).value = "Maximum leaves allowed";
  ws.getCell(3, 16).value = 18;
  [2, 3].forEach((r) => {
    style(ws.getCell(r, 15), {});
    style(ws.getCell(r, 16), { fmt: r === 2 ? DATE : "0", align: "center" });
  });

  header(ws, 5, 15, ["Summary", "Your answer"]);
  [
    ["Average rating", `AVERAGE(E2:E${last})`, "0.00"],
    ["Employees getting an increment", `COUNTIF(J2:J${last},">0")`, "0"],
    ["Payroll after increments", `SUM(K2:K${last})`, INR],
    ["Number of Senior employees", `COUNTIF(I2:I${last},"Senior")`, "0"],
    ["Working days from as-of date to 31 Jan 2027", "NETWORKDAYS(P2,DATE(2027,1,31))", "0"],
  ].forEach(([label, formula, fmt], i) => {
    ws.getCell(6 + i, 15).value = label;
    style(ws.getCell(6 + i, 15), { zebra: i % 2 === 0 });
    calcCell(ws, 6 + i, 16, answers, i % 2 === 0, formula, fmt);
  });
}

export default {
  file: "EasyExcelClass-logic-and-dates.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "Logic & Dates: HR Review Tracker",
      level: "Intermediate",
      goal: "IF, AND, OR, DATEDIF, EDATE, NETWORKDAYS",
      tasks: [
        ["Years of Service from Join Date to the as-of date (column H)", 'DATEDIF(start, end, "Y")'],
        ["Level: Senior 5+ years, Mid 2+ years, otherwise Junior (column I)", "Nested IF: IF(test, value, IF(test, value, other)). Excel 2019+ can use IFS."],
        ["Increment: 10% if rating 4+ and 1+ year; 5% if rating 3+; else 0 (column J)", "IF(AND(...), 10%, IF(..., 5%, 0))"],
        ["New Salary after increment (column K)", "Salary × (1 + increment)."],
        ["Next work anniversary date (column L)", "EDATE(join date, 12 × (years + 1))"],
        ["Flag Review if leaves taken exceed the limit in P3 (column M)", "Compare to a locked cell: $P$3."],
        ["Fill the Summary block", "AVERAGE, COUNTIF, SUM, NETWORKDAYS."],
      ],
    });
    buildTab(wb, false);
    buildTab(wb, true);
    return wb;
  },
};
