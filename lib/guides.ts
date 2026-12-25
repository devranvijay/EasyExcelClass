export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  code?: string;
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  title: string;
  /** <title> tag, aim for 50-60 characters */
  metaTitle: string;
  /** meta description, aim for 120-160 characters */
  description: string;
  /** Direct 40-60 word answer shown first, written to be quoted by search and AI answer engines */
  answer: string;
  sections: GuideSection[];
  faq: [string, string][];
  sheet: { file: string; label: string };
  /** ISO date; updated by hand when the content changes */
  modified: string;
};

const MODIFIED = "2026-12-25";

export const GUIDES: Guide[] = [
  {
    slug: "vlookup-vs-xlookup",
    title: "VLOOKUP vs XLOOKUP: Which Should You Use?",
    metaTitle: "VLOOKUP vs XLOOKUP in Excel: Differences & Examples",
    description:
      "XLOOKUP vs VLOOKUP explained with syntax, a comparison table and examples. Learn when to use each and how to handle missing values.",
    answer:
      "Use XLOOKUP if you have Excel 2021 or Microsoft 365. It can look left or right, returns an exact match by default and lets you set a not-found message. Use VLOOKUP only when you must share files with people on Excel 2019 or older.",
    sections: [
      {
        heading: "Syntax",
        code: `=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])`,
      },
      {
        heading: "Side-by-side comparison",
        table: {
          head: ["Feature", "VLOOKUP", "XLOOKUP"],
          rows: [
            ["Look to the left of the lookup column", "No", "Yes"],
            ["Default match type", "Approximate (TRUE)", "Exact"],
            ["Breaks when a column is inserted", "Yes, it uses a column number", "No, it uses ranges"],
            ["Built-in not-found message", "No, needs IFERROR", "Yes, if_not_found"],
            ["Available in", "All Excel versions", "Excel 2021 and Microsoft 365"],
          ],
        },
      },
      {
        heading: "Example: find a salary from an employee ID",
        paragraphs: ["Your employee table is in A2:D13 with ID in column A and Salary in column D. Both formulas return the salary for ID E105."],
        code: `=VLOOKUP("E105", A2:D13, 4, FALSE)
=XLOOKUP("E105", A2:A13, D2:D13, "Not found")`,
      },
      {
        heading: "Handle IDs that do not exist",
        paragraphs: ["VLOOKUP returns #N/A when nothing matches, so wrap it in IFERROR. XLOOKUP has the message built in as its fourth argument."],
        code: `=IFERROR(VLOOKUP("E999", A2:D13, 4, FALSE), "Not found")`,
      },
      {
        heading: "Which one should you learn first?",
        paragraphs: [
          "Learn VLOOKUP first if your office still uses older Excel versions, because you will meet it in many existing files. Learn XLOOKUP as soon as you have Excel 2021 or Microsoft 365, and use it for all new work.",
        ],
      },
    ],
    faq: [
      ["Is XLOOKUP better than VLOOKUP?", "For most tasks, yes. It looks in any direction, does not break when columns move, defaults to exact match and has a built-in not-found message. VLOOKUP is only better when you need compatibility with older Excel versions."],
      ["Why does VLOOKUP return #N/A?", "The lookup value is not in the first column of the table, it has extra spaces or a different data type, or you asked for an exact match and none exists. Clean the data with TRIM and check that numbers are not stored as text."],
      ["Does XLOOKUP work in Excel 2016?", "No. XLOOKUP needs Excel 2021 or Microsoft 365. In older versions use INDEX and MATCH."],
    ],
    sheet: { file: "EasyExcelClass-lookup-mastery.xlsx", label: "Lookup Mastery practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "remove-duplicates-in-excel",
    title: "How to Remove Duplicates in Excel (4 Easy Methods)",
    metaTitle: "How to Remove Duplicates in Excel: 4 Methods",
    description:
      "Remove or highlight duplicate values in Excel using Remove Duplicates, UNIQUE, conditional formatting and COUNTIF, with step-by-step instructions.",
    answer:
      "Select your data, go to Data > Remove Duplicates, choose the columns to compare and click OK. Excel deletes repeated rows and keeps the first one. Work on a copy first, because the deletion is permanent. In Microsoft 365 you can also use the UNIQUE function to list unique values without deleting anything.",
    sections: [
      {
        heading: "Method 1: the Remove Duplicates tool",
        steps: [
          "Copy your data to a new sheet as a backup.",
          "Click any cell inside the data.",
          "Go to the Data tab and click Remove Duplicates.",
          "Tick My data has headers if the first row is a header.",
          "Choose the columns that define a duplicate.",
          "Click OK. Excel tells you how many duplicates it removed.",
        ],
      },
      {
        heading: "Method 2: the UNIQUE function (Microsoft 365)",
        paragraphs: ["UNIQUE returns the distinct values and leaves your original data untouched. It needs Excel 2021 or Microsoft 365."],
        code: "=UNIQUE(A2:A100)",
      },
      {
        heading: "Method 3: highlight duplicates first",
        steps: [
          "Select the column you want to check.",
          "Go to Home > Conditional Formatting > Highlight Cells Rules > Duplicate Values.",
          "Click OK. Every repeated value is coloured so you can review it before deleting.",
        ],
      },
      {
        heading: "Method 4: flag duplicates with COUNTIF",
        paragraphs: ["Add a helper column, then filter it for Duplicate. This works in every Excel version."],
        code: `=IF(COUNTIF($A$2:$A$100, A2) > 1, "Duplicate", "Unique")`,
      },
      {
        heading: "Clean the data first",
        paragraphs: ["Extra spaces and different capitals make identical values look different. Clean the column before looking for duplicates."],
        code: "=LOWER(TRIM(A2))",
      },
    ],
    faq: [
      ["Does Remove Duplicates keep the first or the last entry?", "It keeps the first occurrence and deletes the later ones."],
      ["How do I remove duplicates based on one column only?", "In the Remove Duplicates dialog, tick only that column. Excel compares just that column and removes rows where it repeats."],
      ["Can I undo Remove Duplicates?", "Yes, press Ctrl + Z straight away. Once you save and close the file the deleted rows cannot be recovered, so keep a backup copy."],
    ],
    sheet: { file: "EasyExcelClass-data-cleaning.xlsx", label: "Data Cleaning practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "pivot-table-tutorial",
    title: "Pivot Table Tutorial for Beginners: Create One in 6 Steps",
    metaTitle: "Pivot Table Tutorial for Beginners in Excel",
    description:
      "Learn how to create an Excel PivotTable in six steps: prepare data, insert, drag fields, group dates, add slicers and refresh.",
    answer:
      "A PivotTable summarises large data in seconds without formulas. Click any cell in your data, choose Insert > PivotTable, then drag fields into Rows, Columns and Values. For example, drag Region to Rows and Revenue to Values to see total revenue by region.",
    sections: [
      {
        heading: "Create a PivotTable step by step",
        steps: [
          "Check that every column has a header and there are no blank rows or merged cells.",
          "Press Ctrl + T to turn the data into a Table.",
          "Click inside the Table, choose Insert > PivotTable, then click OK.",
          "Drag a text field, such as Region, into Rows.",
          "Drag a number field, such as Revenue, into Values. Excel sums it.",
          "Drag Category into Columns to compare regions and categories side by side.",
        ],
      },
      {
        heading: "Group dates by month",
        steps: [
          "Drag the Date field into Rows.",
          "Right-click any date and choose Group.",
          "Select Months, and Years if your data spans more than one year, then click OK.",
        ],
      },
      {
        heading: "Add a slicer to filter with one click",
        steps: [
          "Click inside the PivotTable.",
          "Go to PivotTable Analyze > Insert Slicer and tick Salesperson.",
          "Click a name on the slicer to filter the whole PivotTable.",
        ],
      },
      {
        heading: "Refresh after the data changes",
        paragraphs: ["A PivotTable does not update automatically. Right-click it and choose Refresh, or press Alt + F5."],
      },
      {
        heading: "Check your PivotTable with a formula",
        paragraphs: ["Confirm a number by calculating it directly. This gives the West region total for revenue in column I:"],
        code: `=SUMIFS(I2:I241, C2:C241, "West")`,
      },
    ],
    faq: [
      ["Why does my PivotTable show Count instead of Sum?", "Excel counts when the column contains blanks or text. Fix the data, then right-click the field > Value Field Settings > Sum."],
      ["Why is my PivotTable not updating?", "PivotTables must be refreshed. Right-click and choose Refresh, or press Alt + F5."],
      ["What data layout do PivotTables need?", "One row per record, a single header row, no merged cells and no blank rows or columns inside the data."],
    ],
    sheet: { file: "EasyExcelClass-pivot-table-practice.xlsx", label: "Pivot Table Practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "excel-shortcuts",
    title: "Excel Shortcuts: 15 Keyboard Shortcuts That Save Hours",
    metaTitle: "Excel Keyboard Shortcuts List (Windows)",
    description:
      "The most useful Excel keyboard shortcuts for Windows, grouped by task, with a clear explanation of what each one does.",
    answer:
      "The most useful Excel shortcuts are Ctrl + Arrow to jump to the edge of data, Ctrl + Shift + L for filters, Ctrl + T to create a Table, Alt + = for AutoSum, F4 to lock a cell reference and Ctrl + E for Flash Fill. Learn five a week and they become automatic.",
    sections: [
      {
        heading: "15 shortcuts to learn first",
        table: {
          head: ["Shortcut", "What it does"],
          rows: [
            ["Ctrl + Arrow key", "Jump to the edge of your data"],
            ["Ctrl + Shift + Arrow key", "Select to the edge of the data"],
            ["Ctrl + Space", "Select the entire column"],
            ["Shift + Space", "Select the entire row"],
            ["F2", "Edit the active cell"],
            ["Alt + Enter", "Start a new line inside a cell"],
            ["Ctrl + D", "Fill down"],
            ["Ctrl + ;", "Insert today's date"],
            ["Alt + =", "AutoSum"],
            ["F4", "Toggle absolute and relative references"],
            ["Ctrl + 1", "Open Format Cells"],
            ["Ctrl + T", "Convert a range to a Table"],
            ["Ctrl + Shift + L", "Turn filters on or off"],
            ["Ctrl + E", "Flash Fill"],
            ["Ctrl + `", "Show all formulas on the sheet"],
          ],
        },
      },
      {
        heading: "How to learn them without forgetting",
        paragraphs: [
          "Pick five shortcuts a week and use them for every matching task, even when the mouse feels quicker. After about ten uses each one becomes muscle memory. Track your progress and drill yourself with the free cheat sheet below.",
        ],
      },
      {
        heading: "Mac users",
        paragraphs: ["Most Windows shortcuts work on Mac by using Cmd instead of Ctrl. A few differ, such as editing a cell, so check Excel's built-in shortcut list on Mac."],
      },
    ],
    faq: [
      ["What is the shortcut for AutoSum in Excel?", "Alt + = inserts the SUM function for the numbers above or to the left of the active cell."],
      ["What does F4 do in Excel?", "While editing a formula, F4 cycles a cell reference between relative, absolute and mixed, such as A1, $A$1, A$1 and $A1. Outside a formula it repeats your last action."],
      ["How do I select an entire column or row quickly?", "Press Ctrl + Space for the column and Shift + Space for the row."],
    ],
    sheet: { file: "EasyExcelClass-shortcuts-cheat-sheet.xlsx", label: "Shortcuts cheat sheet (50 shortcuts + drill)" },
    modified: MODIFIED,
  },
  {
    slug: "calculate-emi-in-excel",
    title: "How to Calculate EMI in Excel with the PMT Function",
    metaTitle: "Calculate EMI in Excel: PMT Formula & Example",
    description:
      "Use the PMT function to calculate a loan EMI in Excel, with a worked example, total interest, affordability and a rate-by-tenure table.",
    answer:
      "Use =PMT(annual rate/12, years*12, -loan amount). For a ₹25,00,000 home loan at 8.5% for 20 years, =PMT(8.5%/12, 20*12, -2500000) gives an EMI of about ₹21,696 per month.",
    sections: [
      {
        heading: "The PMT formula",
        code: "=PMT(rate, nper, pv)",
        paragraphs: [
          "rate is the interest rate per month, so divide the annual rate by 12. nper is the total number of monthly payments, so multiply years by 12. pv is the loan amount. Enter it as a negative number so the EMI shows as a positive value.",
        ],
      },
      {
        heading: "Worked example",
        table: {
          head: ["Input", "Value"],
          rows: [
            ["Loan amount", "₹25,00,000"],
            ["Interest rate", "8.5% per year"],
            ["Tenure", "20 years"],
          ],
        },
        code: "=PMT(8.5%/12, 20*12, -2500000)",
        paragraphs: ["The result is about ₹21,696 per month."],
      },
      {
        heading: "Total payment and total interest",
        paragraphs: [
          "Multiply the EMI by the number of payments to get the total you repay: about ₹52.07 lakh. Subtract the loan amount to find the interest: about ₹27.07 lakh, which is roughly 108% of the loan.",
        ],
        code: `Total paid     = EMI * 20 * 12
Total interest = Total paid - Loan amount`,
      },
      {
        heading: "How much loan can you afford?",
        paragraphs: ["Flip the question with PV. If you can pay ₹40,000 a month at the same rate and tenure:"],
        code: "=PV(8.5%/12, 20*12, -40000)",
      },
      {
        heading: "Compare rates and tenures",
        paragraphs: [
          "Build a table with rates down the side and tenures across the top, then use one formula with mixed references and fill it across and down.",
        ],
        code: "=PMT($D2/12, E$1*12, -$B$2)",
      },
    ],
    faq: [
      ["What is the EMI formula?", "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate and n is the number of months. The PMT function does this calculation for you."],
      ["Why is the PMT result negative?", "Excel treats money you pay out as negative. Put a minus sign before the loan amount, as in -2500000, to get a positive EMI."],
      ["Does PMT include processing fees or insurance?", "No. It calculates principal and interest only. Add fees and insurance separately."],
    ],
    sheet: { file: "EasyExcelClass-what-if-loan-emi.xlsx", label: "Home Loan EMI practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "excel-interview-questions",
    title: "Top 10 Excel Interview Questions and Answers",
    metaTitle: "Top 10 Excel Interview Questions and Answers",
    description:
      "Ten commonly asked Excel interview questions with clear model answers on references, lookups, PivotTables and data cleaning.",
    answer:
      "Excel interviews usually test references, IF logic, lookups, PivotTables and data cleaning. Be ready to explain absolute versus relative references, VLOOKUP versus XLOOKUP, how a PivotTable works and how you would remove duplicates. Explain your approach out loud and give a small example.",
    sections: [
      { heading: "1. What is the difference between relative and absolute references?", paragraphs: ["A relative reference like A1 changes when you copy the formula. An absolute reference like $A$1 never changes. Press F4 to switch, for example to keep a tax rate cell fixed while filling down."] },
      { heading: "2. How do SUMIF and SUMIFS differ?", paragraphs: ["SUMIF adds cells that meet one condition. SUMIFS adds cells that meet several conditions, and its sum range comes first."] },
      { heading: "3. What does IFERROR do?", paragraphs: ["It returns a fallback value when a formula produces an error. Use it for expected errors, such as a lookup that finds nothing, and avoid using it to hide real mistakes."] },
      { heading: "4. VLOOKUP or XLOOKUP?", paragraphs: ["XLOOKUP looks in any direction, uses exact match by default and has a built-in not-found message. VLOOKUP works in every version but only looks right and breaks when columns move."] },
      { heading: "5. How do you remove duplicates?", paragraphs: ["Use Data > Remove Duplicates on a copy of the data, or the UNIQUE function in Microsoft 365, which leaves the original untouched."] },
      { heading: "6. What is a PivotTable?", paragraphs: ["A tool that summarises large data by dragging fields into Rows, Columns and Values. It does not update automatically, so you refresh it after the data changes."] },
      { heading: "7. Numbers are stored as text. How do you fix it?", paragraphs: ["Convert them with VALUE, multiply by 1, use Text to Columns, or use the green warning icon. Clean stray spaces with TRIM first."] },
      { heading: "8. What is conditional formatting?", paragraphs: ["Rules that format cells automatically, such as highlighting overdue dates, top values or duplicates, so patterns stand out."] },
      { heading: "9. What do #N/A, #REF! and #VALUE! mean?", paragraphs: ["#N/A means a lookup found no match. #REF! means a referenced cell was deleted. #VALUE! means the wrong data type, such as text in a calculation."] },
      { heading: "10. What is Power Query?", paragraphs: ["Excel's tool to import, clean and combine data. Each step is recorded, so when the source changes you click Refresh instead of repeating the work."] },
    ],
    faq: [
      ["How should I prepare for an Excel interview?", "Practise on real datasets, not just theory. Rehearse explaining each answer out loud and try every example formula in a blank workbook."],
      ["Which Excel functions are asked most often?", "IF, SUMIFS, COUNTIFS, VLOOKUP or XLOOKUP, INDEX and MATCH, TRIM, text functions, and PivotTables."],
      ["Do interviews include a practical Excel test?", "Many do. You may get a small dataset and be asked to clean it, summarise it with a PivotTable or write a lookup, so practise timed tasks."],
    ],
    sheet: { file: "EasyExcelClass-interview-prep.xlsx", label: "Interview Prep workbook (30 questions)" },
    modified: MODIFIED,
  },
  {
    slug: "if-function-in-excel",
    title: "IF Function in Excel: Syntax, Examples and Nested IF",
    metaTitle: "Excel IF Function: Syntax, Examples & AND/OR",
    description:
      "Learn the Excel IF function with simple examples, how to combine it with AND and OR, and how to write nested IFs without mistakes.",
    answer:
      "The IF function returns one value when a condition is true and another when it is false: =IF(condition, value_if_true, value_if_false). For example, =IF(B2>=40,\"Pass\",\"Fail\") shows Pass when B2 is 40 or more.",
    sections: [
      {
        heading: "Syntax and a basic example",
        code: `=IF(logical_test, value_if_true, value_if_false)
=IF(B2>=40, "Pass", "Fail")`,
      },
      {
        heading: "IF with AND and OR",
        paragraphs: ["Use AND when every condition must be true and OR when any one is enough."],
        code: `=IF(AND(B2>=4, C2>=1), "Eligible", "Not eligible")
=IF(OR(D2="North", D2="South"), "Zone A", "Other")`,
      },
      {
        heading: "Nested IF for several outcomes",
        code: `=IF(B2>=90, "A", IF(B2>=75, "B", IF(B2>=60, "C", "D")))`,
        paragraphs: ["Excel evaluates the tests in order, so put the strictest test first. Keep nesting shallow. In Excel 2019 and later, IFS is easier to read for many outcomes."],
      },
      {
        heading: "IF with a calculation",
        paragraphs: ["Pay a 5% bonus only when revenue meets the target, otherwise pay nothing."],
        code: "=IF(H2>=G2, H2*5%, 0)",
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Text must be inside double quotes, such as \"Pass\". Every opening bracket needs a closing one. Comparing a number to text returns FALSE, so check that numbers are not stored as text. Use IFERROR when an error is possible.",
        ],
      },
    ],
    faq: [
      ["How many IFs can you nest in Excel?", "Excel allows up to 64 nested IFs, but more than three or four becomes hard to read. Use IFS, a lookup table or a different approach instead."],
      ["What is the difference between IF and IFS?", "IF handles one test with two outcomes. IFS tests several conditions in order without nesting, and is available in Excel 2019 and Microsoft 365."],
      ["How do I return a blank with IF?", "Return an empty text string, as in =IF(A2=\"\", \"\", A2*2). The cell looks blank but still contains a formula."],
    ],
    sheet: { file: "EasyExcelClass-formula-basics.xlsx", label: "Formula Basics practice sheet" },
    modified: MODIFIED,
  },
];

export const getGuide = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
