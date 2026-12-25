import { GREEN, MUTED, fill, font, header, newWorkbook, startHere, style, widths } from "./kit.mjs";

// [category, action, Windows shortcut, level]
const SHORTCUTS = [
  ["Basics", "Copy", "Ctrl + C", "Beginner"],
  ["Basics", "Cut", "Ctrl + X", "Beginner"],
  ["Basics", "Paste", "Ctrl + V", "Beginner"],
  ["Basics", "Paste Special", "Ctrl + Alt + V", "Intermediate"],
  ["Basics", "Undo", "Ctrl + Z", "Beginner"],
  ["Basics", "Redo", "Ctrl + Y", "Beginner"],
  ["Basics", "Save", "Ctrl + S", "Beginner"],
  ["Basics", "Find", "Ctrl + F", "Beginner"],
  ["Basics", "Find and Replace", "Ctrl + H", "Beginner"],
  ["Navigation", "Jump to the edge of the data", "Ctrl + Arrow key", "Beginner"],
  ["Navigation", "Go to cell A1", "Ctrl + Home", "Beginner"],
  ["Navigation", "Go to the last used cell", "Ctrl + End", "Beginner"],
  ["Navigation", "Go to a specific cell or range", "Ctrl + G", "Intermediate"],
  ["Navigation", "Next worksheet", "Ctrl + Page Down", "Beginner"],
  ["Navigation", "Previous worksheet", "Ctrl + Page Up", "Beginner"],
  ["Selection", "Select the entire column", "Ctrl + Space", "Beginner"],
  ["Selection", "Select the entire row", "Shift + Space", "Beginner"],
  ["Selection", "Select the whole data region", "Ctrl + A", "Beginner"],
  ["Selection", "Select from here to the edge of the data", "Ctrl + Shift + Arrow key", "Intermediate"],
  ["Selection", "Select visible cells only", "Alt + ;", "Advanced"],
  ["Editing", "Edit the active cell", "F2", "Beginner"],
  ["Editing", "Start a new line inside a cell", "Alt + Enter", "Beginner"],
  ["Editing", "Fill down", "Ctrl + D", "Beginner"],
  ["Editing", "Fill right", "Ctrl + R", "Beginner"],
  ["Editing", "Insert cells, rows or columns", "Ctrl + Shift + +", "Intermediate"],
  ["Editing", "Delete cells, rows or columns", "Ctrl + -", "Intermediate"],
  ["Editing", "Insert today's date", "Ctrl + ;", "Beginner"],
  ["Editing", "Insert the current time", "Ctrl + Shift + :", "Intermediate"],
  ["Editing", "Repeat the last action", "F4", "Intermediate"],
  ["Editing", "Flash Fill", "Ctrl + E", "Intermediate"],
  ["Formulas", "AutoSum", "Alt + =", "Beginner"],
  ["Formulas", "Toggle absolute / relative reference", "F4 (while editing a formula)", "Beginner"],
  ["Formulas", "Show all formulas on the sheet", "Ctrl + `", "Intermediate"],
  ["Formulas", "Insert Function dialog", "Shift + F3", "Intermediate"],
  ["Formulas", "Recalculate now", "F9", "Intermediate"],
  ["Formatting", "Format Cells dialog", "Ctrl + 1", "Beginner"],
  ["Formatting", "Bold", "Ctrl + B", "Beginner"],
  ["Formatting", "Currency format", "Ctrl + Shift + $", "Intermediate"],
  ["Formatting", "Percentage format", "Ctrl + Shift + %", "Intermediate"],
  ["Formatting", "Number format with thousands separator", "Ctrl + Shift + !", "Intermediate"],
  ["Formatting", "Date format", "Ctrl + Shift + #", "Intermediate"],
  ["Formatting", "Outline border", "Ctrl + Shift + &", "Advanced"],
  ["Data", "Turn filters on or off", "Ctrl + Shift + L", "Beginner"],
  ["Data", "Convert a range to a Table", "Ctrl + T", "Beginner"],
  ["Data", "Insert a PivotTable", "Alt, N, V", "Intermediate"],
  ["Data", "Insert a chart on this sheet", "Alt + F1", "Intermediate"],
  ["Data", "Freeze panes", "Alt, W, F, F", "Intermediate"],
  ["Data", "Text to Columns", "Alt, A, E", "Intermediate"],
  ["Data", "Remove Duplicates", "Alt, A, M", "Intermediate"],
  ["Data", "Hide selected rows", "Ctrl + 9", "Advanced"],
  ["Data", "Hide selected columns", "Ctrl + 0", "Advanced"],
];

const DRILL = [
  ["Add up the numbers above the active cell", "Alt + ="],
  ["Jump to the last row of a data block", "Ctrl + Down Arrow"],
  ["Lock a cell reference inside a formula", "F4"],
  ["Edit the active cell without the mouse", "F2"],
  ["Turn filters on for a data range", "Ctrl + Shift + L"],
  ["Convert a data range into a Table", "Ctrl + T"],
  ["Stamp today's date into a cell", "Ctrl + ;"],
  ["Open the Format Cells dialog", "Ctrl + 1"],
  ["Select the entire column", "Ctrl + Space"],
  ["Copy the cell above into the selected cells", "Ctrl + D"],
  ["Show every formula on the sheet", "Ctrl + `"],
  ["Split full names into first names from an example", "Ctrl + E"],
];

const LEVEL_COLOR = { Beginner: "FFEAF6EF", Intermediate: "FFFFF4C2", Advanced: "FFFDE4E1" };

function cheatSheet(wb) {
  const ws = wb.addWorksheet("Cheat Sheet", { views: [{ state: "frozen", ySplit: 1 }] });
  widths(ws, [14, 44, 30, 14, 12]);
  header(ws, 1, 1, ["Category", "What it does", "Windows shortcut", "Level", "Learned?"]);
  SHORTCUTS.forEach(([cat, action, keys, level], i) => {
    const r = i + 2;
    [cat, action, keys, level, null].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, input: c === 4, align: c >= 3 ? "center" : undefined });
    });
    ws.getCell(r, 3).font = font({ bold: true, name: "Consolas" });
    ws.getCell(r, 4).fill = fill(LEVEL_COLOR[level]);
  });
  const last = SHORTCUTS.length + 1;
  ws.autoFilter = `A1:E${last}`;
  const note = last + 2;
  ws.mergeCells(`A${note}:E${note}`);
  ws.getCell(`A${note}`).value = "On Mac, use Cmd in place of Ctrl for most of these. Type a ✔ in Learned? as you master each one.";
  ws.getCell(`A${note}`).font = font({ color: { argb: MUTED }, italic: true });
  ws.getCell(`A${note + 1}`).value = "Learned so far:";
  ws.getCell(`A${note + 1}`).font = font({ bold: true });
  ws.getCell(`C${note + 1}`).value = { formula: `COUNTA(E2:E${last})&" of "&ROWS(E2:E${last})` };
  ws.getCell(`C${note + 1}`).font = font({ bold: true, color: { argb: GREEN } });
}

function drill(wb) {
  const ws = wb.addWorksheet("Drill", { views: [{ state: "frozen", ySplit: 1 }] });
  widths(ws, [5, 52, 26, 14]);
  header(ws, 1, 1, ["#", "Scenario", "Your shortcut (type it)", "Result"]);
  DRILL.forEach(([scenario], i) => {
    const r = i + 2;
    ws.getCell(r, 1).value = i + 1;
    ws.getCell(r, 2).value = scenario;
    style(ws.getCell(r, 1), { zebra: i % 2 === 0, align: "center" });
    style(ws.getCell(r, 2), { zebra: i % 2 === 0 });
    style(ws.getCell(r, 3), { input: true });
    ws.getCell(r, 4).value = {
      formula: `IF(C${r}="","",IF(UPPER(SUBSTITUTE(C${r}," ",""))=UPPER(SUBSTITUTE(Answers!C${r}," ","")),"Correct","Try again"))`,
    };
    style(ws.getCell(r, 4), { zebra: i % 2 === 0, align: "center" });
  });
  ws.getCell(DRILL.length + 3, 2).value = "Score:";
  ws.getCell(DRILL.length + 3, 2).font = font({ bold: true });
  ws.getCell(DRILL.length + 3, 3).value = { formula: `COUNTIF(D2:D${DRILL.length + 1},"Correct")&" / ${DRILL.length}"` };
  ws.getCell(DRILL.length + 3, 3).font = font({ bold: true, color: { argb: GREEN } });
}

function answers(wb) {
  const ws = wb.addWorksheet("Answers", { views: [{ state: "frozen", ySplit: 1 }] });
  widths(ws, [5, 52, 26]);
  header(ws, 1, 1, ["#", "Scenario", "Shortcut"]);
  DRILL.forEach(([scenario, keys], i) => {
    const r = i + 2;
    [i + 1, scenario, keys].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, align: c === 0 ? "center" : undefined });
    });
  });
}

export default {
  file: "EasyExcelClass-shortcuts-cheat-sheet.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "Excel Shortcuts: Cheat Sheet and Drill",
      level: "Beginner to Advanced",
      goal: "50 shortcuts that save hours every week",
      steps: [
        "1.  Skim the Cheat Sheet tab. Filter by Level to start with Beginner.",
        "2.  Learn five shortcuts a week and mark them Learned.",
        "3.  Test yourself on the Drill tab. Answers are on the Answers tab.",
      ],
      tasks: [
        ["Filter the Cheat Sheet to Beginner and learn all of them", "Use the Level drop-down in the header."],
        ["Practise a shortcut 10 times before moving on", "Repetition builds muscle memory."],
        ["Take the Drill, then re-take it a week later", "Aim for 12 / 12."],
        ["Use only the keyboard for one full work session", "Leave the mouse alone."],
      ],
    });
    cheatSheet(wb);
    drill(wb);
    answers(wb);
    return wb;
  },
};
