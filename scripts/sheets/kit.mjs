// Shared helpers for the practice workbooks.
import ExcelJS from "exceljs";

export const GREEN = "FF107C41";
export const TINT = "FFEAF6EF";
export const INPUT = "FFFFF4C2";
export const INK = "FF1D1D1F";
export const MUTED = "FF6E6E73";
export const YOUTUBE = "https://www.youtube.com/@EasyExcelClass";
export const INSTAGRAM = "https://www.instagram.com/easyexcelclass/";
export const INR = "[$₹-4009]#,##0";
// Indian digit grouping (lakh / crore)
export const INR_LAKH = '[>=10000000]"₹"##\\,##\\,##\\,##0;[>=100000]"₹"##\\,##\\,##0;"₹"##,##0';

const thin = { style: "thin", color: { argb: "FFD9DEDB" } };
export const box = { top: thin, left: thin, bottom: thin, right: thin };
export const font = (extra = {}) => ({ name: "Calibri", size: 11, color: { argb: INK }, ...extra });
export const fill = (argb) => ({ type: "pattern", pattern: "solid", fgColor: { argb } });

export function header(ws, row, startCol, labels) {
  labels.forEach((text, i) => {
    const c = ws.getCell(row, startCol + i);
    c.value = text;
    c.font = font({ bold: true, color: { argb: "FFFFFFFF" } });
    c.fill = fill(GREEN);
    c.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    c.border = box;
  });
  ws.getRow(row).height = 24;
}

export function style(cell, { zebra, input, fmt, align, wrap } = {}) {
  cell.border = box;
  cell.font = font();
  if (fmt) cell.numFmt = fmt;
  if (align || wrap) cell.alignment = { horizontal: align, wrapText: wrap, vertical: wrap ? "top" : undefined };
  if (input) cell.fill = fill(INPUT);
  else if (zebra) cell.fill = fill(TINT);
}

/** A formula cell: empty yellow input on Practice, live formula on Answers. */
export function calcCell(ws, r, col, answers, zebra, formula, fmt) {
  const cell = ws.getCell(r, col);
  cell.value = answers ? { formula } : null;
  style(cell, { input: !answers, zebra: answers && zebra, fmt });
}

export const widths = (ws, list) => list.forEach((w, i) => (ws.getColumn(i + 1).width = w));

export function newWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EasyExcelClass";
  wb.calcProperties.fullCalcOnLoad = true; // Excel computes the Answers formulas on open
  return wb;
}

export const tab = (wb, answers) =>
  wb.addWorksheet(answers ? "Answers" : "Practice", { views: [{ state: "frozen", ySplit: 1 }] });

/** Deterministic pseudo-random so regenerated files are identical. */
export function seeded(n) {
  let s = n;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

export function startHere(wb, { title, level, goal, tasks, steps }) {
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
  const how = steps ?? [
    "1.  Open the Practice tab. Yellow cells are yours to fill.",
    "2.  Work through the tasks below, one at a time.",
    "3.  Stuck? Check the Answers tab, then watch the lesson on YouTube.",
  ];
  how.forEach((t, i) => {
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
