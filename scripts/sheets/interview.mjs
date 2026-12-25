import { GREEN, fill, font, header, newWorkbook, startHere, style, widths } from "./kit.mjs";

// [level, topic, question, model answer, example]
const QUESTIONS = [
  ["Beginner", "References", "What is the difference between relative, absolute and mixed references?", "A relative reference (A1) shifts when you copy the formula. An absolute reference ($A$1) never changes. A mixed reference locks only the row (A$1) or the column ($A1). Press F4 to cycle through them.", "=B2*$F$1 keeps the tax rate in F1 fixed while you fill down."],
  ["Beginner", "Basics", "What is the difference between a workbook and a worksheet?", "A workbook is the whole Excel file. A worksheet is a single tab inside it. One workbook can hold many worksheets.", "Sales.xlsx (workbook) with tabs Jan, Feb, Mar (worksheets)."],
  ["Beginner", "Formulas", "How do SUM, SUMIF and SUMIFS differ?", "SUM adds everything. SUMIF adds cells that meet one condition. SUMIFS adds cells that meet several conditions, and its sum range comes first.", '=SUMIFS(D:D,B:B,"North",C:C,"Laptop")'],
  ["Beginner", "Formulas", "What is the difference between COUNT, COUNTA and COUNTBLANK?", "COUNT counts numbers only. COUNTA counts every non-empty cell, including text. COUNTBLANK counts empty cells.", "=COUNTA(A2:A100)"],
  ["Beginner", "Formulas", "What does IFERROR do, and when should you avoid it?", "IFERROR returns a fallback value when a formula errors. Use it for expected errors such as a lookup that finds nothing. Avoid wrapping everything in it, because it can hide real mistakes.", '=IFERROR(VLOOKUP(A2,Data,2,FALSE),"Not found")'],
  ["Beginner", "Logic", "Nested IF versus IFS: which is better?", "IFS (Excel 2019 and later) tests conditions in order and is easier to read than deeply nested IFs. Add TRUE as the last condition to act as a default.", '=IFS(B2>=90,"A",B2>=75,"B",TRUE,"C")'],
  ["Beginner", "Logic", "How do you combine conditions inside IF?", "Use AND when all conditions must be true, OR when any one is enough, and NOT to reverse a result.", '=IF(AND(B2>=4,C2>=1),"Eligible","No")'],
  ["Beginner", "Data", "How do you remove duplicates, and what is the risk?", "Data > Remove Duplicates deletes repeated rows permanently, so work on a copy. In Microsoft 365 you can also use UNIQUE, which leaves the original data untouched.", "=UNIQUE(A2:A500)"],
  ["Beginner", "Data", "What is the difference between sorting and filtering?", "Sorting reorders rows. Filtering temporarily hides rows that do not match, without deleting anything.", "Ctrl + Shift + L toggles filters."],
  ["Beginner", "Navigation", "Why use Freeze Panes?", "It keeps header rows or ID columns visible while you scroll through a long table.", "View > Freeze Panes > Freeze Top Row."],
  ["Beginner", "Errors", "What do #N/A, #REF!, #VALUE!, #DIV/0! and #NAME? mean?", "#N/A: a lookup found no match. #REF!: a referenced cell was deleted. #VALUE!: wrong data type, such as text in a calculation. #DIV/0!: division by zero. #NAME?: Excel does not recognise a function or name.", "Click the warning icon > Show Calculation Steps."],
  ["Beginner", "Formatting", "What is conditional formatting used for?", "It formats cells automatically based on rules, such as highlighting overdue dates, top values or duplicates, so patterns stand out.", "Home > Conditional Formatting > Highlight Cells Rules."],
  ["Intermediate", "Lookup", "What are the limits of VLOOKUP, and how does XLOOKUP fix them?", "VLOOKUP can only look right, breaks if columns are inserted because it uses a column number, and defaults to approximate match. XLOOKUP looks in any direction, uses ranges, defaults to exact match and has a built-in not-found argument.", '=XLOOKUP(A2,IDs,Names,"Not found")'],
  ["Intermediate", "Lookup", "Why do some analysts prefer INDEX and MATCH?", "They work in every Excel version, look left or right, and do not break when columns move. INDEX returns a value at a position and MATCH finds that position.", "=INDEX(C:C,MATCH(F2,A:A,0))"],
  ["Intermediate", "Lookup", "When would you use an approximate-match lookup?", "For ranges such as tax slabs or grade bands. The lookup column must be sorted ascending, and the result is the closest value that does not exceed the lookup value.", "=VLOOKUP(B2,Slabs,2,TRUE)"],
  ["Intermediate", "Text", "How do you split or extract parts of text?", "Use LEFT, RIGHT and MID with FIND or SEARCH for positions. For one-off jobs, Text to Columns or Flash Fill (Ctrl + E) is faster. Microsoft 365 also has TEXTSPLIT.", '=LEFT(A2,FIND(" ",A2)-1)'],
  ["Intermediate", "Text", "Numbers are stored as text and will not add up. How do you fix it?", "Convert them: multiply by 1, use VALUE, use Text to Columns > Finish, or use the green warning icon > Convert to Number. TRIM and CLEAN remove stray spaces and hidden characters first.", "=VALUE(TRIM(A2))"],
  ["Intermediate", "Dates", "Which functions do you use for date calculations?", "DATEDIF for years, months or days between dates. EDATE and EOMONTH to move by months. NETWORKDAYS for working days. DATE builds a date from year, month and day.", '=DATEDIF(B2,TODAY(),"Y")'],
  ["Intermediate", "Pivot", "What is a PivotTable and when do you use it?", "A PivotTable summarises large data by dragging fields into Rows, Columns, Values and Filters, without writing formulas. After the source data changes, you must Refresh it.", "Insert > PivotTable, or Alt, N, V."],
  ["Intermediate", "Pivot", "What are slicers, grouping and calculated fields in a PivotTable?", "Slicers are visual filter buttons. Grouping rolls dates into months, quarters or years, or numbers into ranges. A calculated field adds a formula based on other fields, such as Profit = Revenue − Cost.", "PivotTable Analyze > Insert Slicer."],
  ["Intermediate", "Tables", "What are the benefits of Excel Tables?", "Tables expand automatically, keep formatting and formulas consistent, allow readable structured references and feed PivotTables and charts that update as data grows.", "=SUM(Sales[Revenue])"],
  ["Intermediate", "Validation", "How do you restrict what users can type into a cell?", "Use Data > Data Validation. Allow a drop-down list, whole numbers, dates or a custom formula, add an input message and set an error alert for bad entries.", "Allow: List, Source: Yes,No,Maybe"],
  ["Intermediate", "Names", "Why use named ranges?", "Names make formulas readable, are easy to reuse and update in one place. Create them in the Name Box or under Formulas > Name Manager.", "=SUM(Q1_Sales)"],
  ["Intermediate", "Statistics", "When would you use MEDIAN instead of AVERAGE?", "When outliers skew the data, such as salaries or house prices. The median is the middle value and is not pulled by extremes.", "=MEDIAN(D2:D500)"],
  ["Advanced", "Dynamic arrays", "What are dynamic array functions?", "FILTER, SORT, UNIQUE, SEQUENCE and XLOOKUP return many values that spill into neighbouring cells automatically. They need Excel 2021 or Microsoft 365.", '=FILTER(A2:D500,C2:C500="West")'],
  ["Advanced", "Power Query", "What is Power Query and when do you use it?", "It is Excel's tool to import, clean and combine data. Each step is recorded, so when the source changes you click Refresh instead of repeating the work. Ideal for merging monthly files.", "Data > Get Data > From Folder."],
  ["Advanced", "Performance", "Why is a workbook slow and how do you speed it up?", "Common causes are volatile functions (TODAY, NOW, OFFSET, INDIRECT, RAND), full-column references in heavy formulas, too many lookups and excess formatting. Use Tables, replace volatile functions, and switch to manual calculation while editing.", "Formulas > Calculation Options > Manual."],
  ["Advanced", "Auditing", "How do you find and fix a circular reference or a wrong formula?", "Use Formulas > Error Checking > Circular References, Trace Precedents and Dependents, and Evaluate Formula to step through the logic.", "Ctrl + ` shows all formulas."],
  ["Advanced", "What-if", "Goal Seek, Data Table and Scenario Manager: what is the difference?", "Goal Seek finds the one input that gives a target result. A Data Table shows results for many input values at once. Scenario Manager stores and compares named sets of inputs.", "Data > What-If Analysis."],
  ["Advanced", "Automation", "What is a macro and what are the risks?", "A macro records or runs VBA code to automate repeated steps. Files must be saved as .xlsm, and macros from unknown sources can be unsafe, so only enable trusted ones.", "View > Macros > Record Macro."],
  ["Advanced", "Security", "What is the difference between protecting a sheet, a workbook and a file?", "Protect Sheet stops edits to locked cells. Protect Workbook stops adding, deleting or renaming sheets. Encrypting with a password controls who can open the file at all.", "Review > Protect Sheet."],
];

const TOPICS = [
  "Basics and shortcuts", "Core formulas (SUM, COUNT, IF)", "Logical functions", "Lookups (VLOOKUP, XLOOKUP)",
  "Text and data cleaning", "Dates", "PivotTables", "Validation and formatting", "Power Query and automation", "What-if analysis",
];

function questionBank(wb) {
  const ws = wb.addWorksheet("Question Bank", { views: [{ state: "frozen", ySplit: 1 }] });
  widths(ws, [5, 13, 15, 46, 72, 42]);
  header(ws, 1, 1, ["#", "Level", "Topic", "Interview question", "Model answer", "Example"]);
  const colors = { Beginner: "FFEAF6EF", Intermediate: "FFFFF4C2", Advanced: "FFFDE4E1" };
  QUESTIONS.forEach((q, i) => {
    const r = i + 2;
    [i + 1, ...q].forEach((v, c) => {
      const cell = ws.getCell(r, c + 1);
      cell.value = v;
      style(cell, { zebra: i % 2 === 0, wrap: true, align: c === 0 ? "center" : "left" });
    });
    ws.getCell(r, 2).fill = fill(colors[q[0]]);
    ws.getCell(r, 6).font = font({ name: "Consolas", size: 10 });
    ws.getRow(r).height = Math.max(48, Math.ceil(q[3].length / 78) * 16 + 8);
  });
  ws.autoFilter = `A1:F${QUESTIONS.length + 1}`;
}

function readiness(wb) {
  const ws = wb.addWorksheet("Readiness", { views: [{ state: "frozen", ySplit: 1 }] });
  widths(ws, [36, 18, 20]);
  header(ws, 1, 1, ["Topic", "Your rating (1 to 5)", "Status"]);
  TOPICS.forEach((topic, i) => {
    const r = i + 2;
    ws.getCell(r, 1).value = topic;
    style(ws.getCell(r, 1), { zebra: i % 2 === 0 });
    style(ws.getCell(r, 2), { input: true, align: "center" });
    ws.getCell(r, 3).value = {
      formula: `IF(B${r}="","",IF(B${r}>=4,"Interview ready",IF(B${r}>=3,"Almost there","Practise more")))`,
    };
    style(ws.getCell(r, 3), { zebra: i % 2 === 0, align: "center" });
    ws.getCell(r, 2).dataValidation = { type: "whole", operator: "between", formula1: "1", formula2: "5", showErrorMessage: true, errorTitle: "Rating", error: "Enter a whole number from 1 to 5." };
  });
  const end = TOPICS.length + 3;
  ws.getCell(end, 1).value = "Overall readiness";
  ws.getCell(end, 1).font = font({ bold: true });
  ws.getCell(end, 2).value = { formula: `IFERROR(AVERAGE(B2:B${TOPICS.length + 1}),"")` };
  ws.getCell(end, 2).numFmt = "0.0";
  ws.getCell(end, 2).alignment = { horizontal: "center" };
  ws.getCell(end, 2).font = font({ bold: true, color: { argb: GREEN }, size: 14 });
  ws.getCell(end + 1, 1).value = "Weakest topics: filter Status for Practise more, then study those questions first.";
  ws.getCell(end + 1, 1).font = font({ italic: true, color: { argb: "FF6E6E73" } });
}

export default {
  file: "EasyExcelClass-interview-prep.xlsx",
  build() {
    const wb = newWorkbook();
    startHere(wb, {
      title: "Excel Interview Prep: 30 Questions with Answers",
      level: "Beginner to Advanced",
      goal: "Model answers, examples and a readiness score",
      steps: [
        "1.  Rate yourself on the Readiness tab to find weak topics.",
        "2.  Study the Question Bank. Filter by Level or Topic.",
        "3.  Say each answer out loud, then try the example in Excel.",
      ],
      tasks: [
        ["Rate yourself honestly on all 10 topics", "Yellow cells on the Readiness tab."],
        ["Study every question rated Practise more", "Filter the Question Bank by Topic."],
        ["Type each example formula into a blank sheet", "Seeing the result makes the answer stick."],
        ["Answer 5 random questions out loud, without notes", "Interviews test explanation, not memory."],
        ["Re-rate yourself after one week", "Aim for Interview ready everywhere."],
      ],
    });
    questionBank(wb);
    readiness(wb);
    return wb;
  },
};
