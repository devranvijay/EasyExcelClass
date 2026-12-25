export type Shortcut = {
  category: string;
  action: string;
  win: string;
  mac: string;
};

export const CATEGORIES = ["Basics", "Navigation", "Selection", "Editing", "Formulas", "Formatting", "Data"] as const;

const NONE = "No shortcut. Use the ribbon:";

// Windows: Microsoft Excel. Mac: Microsoft 365 for Mac. Some Mac keys depend on keyboard settings.
export const SHORTCUTS: Shortcut[] = [
  { category: "Basics", action: "Copy", win: "Ctrl + C", mac: "Cmd + C" },
  { category: "Basics", action: "Cut", win: "Ctrl + X", mac: "Cmd + X" },
  { category: "Basics", action: "Paste", win: "Ctrl + V", mac: "Cmd + V" },
  { category: "Basics", action: "Paste Special", win: "Ctrl + Alt + V", mac: "Cmd + Ctrl + V" },
  { category: "Basics", action: "Undo", win: "Ctrl + Z", mac: "Cmd + Z" },
  { category: "Basics", action: "Redo", win: "Ctrl + Y", mac: "Cmd + Y" },
  { category: "Basics", action: "Save", win: "Ctrl + S", mac: "Cmd + S" },
  { category: "Basics", action: "Find", win: "Ctrl + F", mac: "Cmd + F" },
  { category: "Basics", action: "Find and Replace", win: "Ctrl + H", mac: "Ctrl + H" },
  { category: "Navigation", action: "Jump to the edge of the data", win: "Ctrl + Arrow key", mac: "Cmd + Arrow key" },
  { category: "Navigation", action: "Go to cell A1", win: "Ctrl + Home", mac: "Ctrl + Home (laptop: Fn + Ctrl + Left)" },
  { category: "Navigation", action: "Go to the last used cell", win: "Ctrl + End", mac: "Ctrl + End (laptop: Fn + Ctrl + Right)" },
  { category: "Navigation", action: "Go to a specific cell or range", win: "Ctrl + G", mac: "Ctrl + G" },
  { category: "Navigation", action: "Next worksheet", win: "Ctrl + Page Down", mac: "Ctrl + Page Down" },
  { category: "Navigation", action: "Previous worksheet", win: "Ctrl + Page Up", mac: "Ctrl + Page Up" },
  { category: "Selection", action: "Select the entire column", win: "Ctrl + Space", mac: "Ctrl + Space" },
  { category: "Selection", action: "Select the entire row", win: "Shift + Space", mac: "Shift + Space" },
  { category: "Selection", action: "Select the whole data region", win: "Ctrl + A", mac: "Cmd + A" },
  { category: "Selection", action: "Select to the edge of the data", win: "Ctrl + Shift + Arrow key", mac: "Cmd + Shift + Arrow key" },
  { category: "Selection", action: "Select visible cells only", win: "Alt + ;", mac: "Cmd + Shift + Z" },
  { category: "Editing", action: "Edit the active cell", win: "F2", mac: "Ctrl + U" },
  { category: "Editing", action: "Start a new line inside a cell", win: "Alt + Enter", mac: "Ctrl + Option + Return" },
  { category: "Editing", action: "Fill down", win: "Ctrl + D", mac: "Cmd + D" },
  { category: "Editing", action: "Fill right", win: "Ctrl + R", mac: "Cmd + R" },
  { category: "Editing", action: "Insert cells, rows or columns", win: "Ctrl + Shift + +", mac: "Ctrl + Shift + =" },
  { category: "Editing", action: "Delete cells, rows or columns", win: "Ctrl + -", mac: "Cmd + -" },
  { category: "Editing", action: "Insert today's date", win: "Ctrl + ;", mac: "Ctrl + ;" },
  { category: "Editing", action: "Insert the current time", win: "Ctrl + Shift + :", mac: "Cmd + ;" },
  { category: "Editing", action: "Repeat the last action", win: "F4", mac: "Cmd + Y" },
  { category: "Editing", action: "Flash Fill", win: "Ctrl + E", mac: "Ctrl + E" },
  { category: "Formulas", action: "AutoSum", win: "Alt + =", mac: "Cmd + Shift + T" },
  { category: "Formulas", action: "Toggle absolute and relative reference", win: "F4 (while editing a formula)", mac: "Cmd + T" },
  { category: "Formulas", action: "Show all formulas on the sheet", win: "Ctrl + `", mac: "Ctrl + `" },
  { category: "Formulas", action: "Insert Function dialog", win: "Shift + F3", mac: "Shift + F3 (laptop: Fn + Shift + F3)" },
  { category: "Formulas", action: "Recalculate now", win: "F9", mac: "Cmd + =" },
  { category: "Formatting", action: "Format Cells dialog", win: "Ctrl + 1", mac: "Cmd + 1" },
  { category: "Formatting", action: "Bold", win: "Ctrl + B", mac: "Cmd + B" },
  { category: "Formatting", action: "Currency format", win: "Ctrl + Shift + $", mac: "Ctrl + Shift + $" },
  { category: "Formatting", action: "Percentage format", win: "Ctrl + Shift + %", mac: "Ctrl + Shift + %" },
  { category: "Formatting", action: "Number format with thousands separator", win: "Ctrl + Shift + !", mac: "Ctrl + Shift + !" },
  { category: "Formatting", action: "Date format", win: "Ctrl + Shift + #", mac: "Ctrl + Shift + #" },
  { category: "Formatting", action: "Outline border", win: "Ctrl + Shift + &", mac: "Cmd + Option + 0" },
  { category: "Data", action: "Turn filters on or off", win: "Ctrl + Shift + L", mac: "Cmd + Shift + F" },
  { category: "Data", action: "Convert a range to a Table", win: "Ctrl + T", mac: "Ctrl + T" },
  { category: "Data", action: "Insert a PivotTable", win: "Alt, N, V", mac: `${NONE} Insert > PivotTable` },
  { category: "Data", action: "Insert a chart on this sheet", win: "Alt + F1", mac: `${NONE} Insert > Chart` },
  { category: "Data", action: "Freeze panes", win: "Alt, W, F, F", mac: `${NONE} View > Freeze Panes` },
  { category: "Data", action: "Text to Columns", win: "Alt, A, E", mac: `${NONE} Data > Text to Columns` },
  { category: "Data", action: "Remove Duplicates", win: "Alt, A, M", mac: `${NONE} Data > Remove Duplicates` },
  { category: "Data", action: "Hide selected rows", win: "Ctrl + 9", mac: "Ctrl + 9" },
  { category: "Data", action: "Hide selected columns", win: "Ctrl + 0", mac: "Ctrl + 0" },
];
