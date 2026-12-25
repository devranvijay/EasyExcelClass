import type { Challenge } from "@/components/LiveSheet";
import type { Grid } from "@/lib/formula";

export type Lesson = {
  slug: string;
  /** Short label for navigation and the footer */
  nav: string;
  title: string;
  metaTitle: string;
  description: string;
  /** One line for cards */
  short: string;
  /** The task in the boss's words */
  problem: string;
  /** 2-3 sentence direct answer, written to be quoted by search and answer engines */
  answer: string;
  formula: string;
  needs: string;
  sheet: { title: string; initial: Grid; cols: number; rows: number; widths: number[]; challenge: Challenge };
  /** [piece of the formula, what it does] */
  parts: [string, string][];
  /** [symptom, cause and fix] */
  breaks: [string, string][];
  older: string;
  faq: [string, string][];
  file: { file: string; label: string };
  modified: string;
};

const MODIFIED = "2026-12-25";

const ORDERS: Grid = {
  A1: "Order", B1: "Region", C1: "Amount",
  A2: "ORD-1001", B2: "North", C2: "12000",
  A3: "ORD-1002", B3: "South", C3: "9500",
  A4: "ORD-1003", B4: "North", C4: "14300",
  A5: "ORD-1004", B5: "East", C5: "7800",
  A6: "ORD-1005", B6: "North", C6: "11200",
  A7: "ORD-1006", B7: "West", C7: "6400",
  A8: "ORD-1007", B8: "South", C8: "8800",
  A9: "ORD-1008", B9: "North", C9: "15100",
};

export const LESSONS: Lesson[] = [
  {
    slug: "count-orders-by-region-countif",
    nav: "COUNTIF",
    title: "Count the orders from one region with COUNTIF",
    metaTitle: "COUNTIF in Excel: Count Cells That Match",
    description: "How to count how many rows match one condition in Excel with COUNTIF. Type the formula in a live sheet, see the result and learn why it breaks.",
    short: "Count how many orders came from one region.",
    problem: "My manager asked how many orders came from the North region. I have eight orders in a list and I do not want to count them by hand.",
    answer: 'Use COUNTIF with the range and the condition. =COUNTIF(B2:B9,"North") counts the cells in B2:B9 that equal North. It works in every version of Excel.',
    formula: '=COUNTIF(B2:B9,"North")',
    needs: "Every version of Excel",
    sheet: {
      title: "Orders.xlsx",
      initial: { ...ORDERS, D1: "North orders" },
      cols: 4,
      rows: 9,
      widths: [7, 6, 6, 8],
      challenge: {
        cell: "D2",
        expected: 4,
        prompt: "Count the North orders. Type a formula in the yellow cell.",
        hint: "COUNTIF needs two things: the range to look in, and the condition in quotes. The Region column is B2 to B9.",
        solution: '=COUNTIF(B2:B9,"North")',
      },
    },
    parts: [
      ["COUNTIF(", "Counts the cells that match one condition."],
      ["B2:B9", "The range to look in. Here it is the Region column, without the header."],
      ['"North"', "The condition. Text always goes inside double quotes."],
      [")", "Closes the function."],
    ],
    breaks: [
      ["It returns 0 but you can see matching rows", "A hidden space. \"North \" is not the same as \"North\". Clean the column with TRIM first."],
      ["#NAME?", "A typo in the function name, or the text is missing its quotes."],
      ["The count is one too high or too low", "The range includes the header row or stops before the last row."],
    ],
    older: "COUNTIF works in every Excel version. To count with two conditions use COUNTIFS.",
    faq: [
      ["How do I count with two conditions?", 'Use COUNTIFS, for example =COUNTIFS(B2:B9,"North",C2:C9,">10000") counts North orders above 10,000.'],
      ["Is COUNTIF case sensitive?", "No. North and north are counted the same."],
    ],
    file: { file: "EasyExcelClass-formula-basics.xlsx", label: "Formula Basics practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "sum-sales-by-region-sumif",
    nav: "SUMIF",
    title: "Add up the sales of one region with SUMIF",
    metaTitle: "SUMIF in Excel: Sum by One Condition",
    description: "Learn SUMIF with a live sheet: add up only the amounts that match a region. Includes how each part works and common mistakes.",
    short: "Total the sales for one region only.",
    problem: "I need the total sales for the North region, not the whole sheet.",
    answer: 'Use SUMIF with the range to check, the condition and the range to add. =SUMIF(B2:B9,"North",C2:C9) adds the Amount values only for rows where the Region is North.',
    formula: '=SUMIF(B2:B9,"North",C2:C9)',
    needs: "Every version of Excel",
    sheet: {
      title: "Orders.xlsx",
      initial: { ...ORDERS, D1: "North total" },
      cols: 4,
      rows: 9,
      widths: [7, 6, 6, 8],
      challenge: {
        cell: "D2",
        expected: 52600,
        prompt: "Add up the North amounts. Type a formula in the yellow cell.",
        hint: "SUMIF takes three parts: the range to check, the condition, and the range to add up.",
        solution: '=SUMIF(B2:B9,"North",C2:C9)',
      },
    },
    parts: [
      ["SUMIF(", "Adds up the numbers that match one condition."],
      ["B2:B9", "The range to check: the Region column."],
      ['"North"', "The condition."],
      ["C2:C9", "The numbers to add: the Amount column. It must be the same size as the first range."],
      [")", "Closes the function."],
    ],
    breaks: [
      ["The total is 0", "The amounts are stored as text. Convert them to numbers, or the check range has hidden spaces."],
      ["The total looks wrong", "The two ranges are different sizes or start on different rows, so rows no longer line up."],
      ["#NAME?", "A typo in SUMIF, or the condition is missing its quotes."],
    ],
    older: "SUMIF works in every version. For two or more conditions use SUMIFS, where the range to add comes first.",
    faq: [
      ["What is the difference between SUMIF and SUMIFS?", "SUMIF handles one condition. SUMIFS handles several, and puts the range to add first."],
      ["Can I use a cell instead of typing North?", 'Yes. If E1 contains North, use =SUMIF(B2:B9,E1,C2:C9). No quotes are needed around a cell reference.'],
    ],
    file: { file: "EasyExcelClass-formula-basics.xlsx", label: "Formula Basics practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "find-price-with-vlookup",
    nav: "VLOOKUP",
    title: "Find a price from a product code with VLOOKUP",
    metaTitle: "VLOOKUP Example: Find a Price from a Code",
    description: "A hands-on VLOOKUP example. Find the price for a product code in a live sheet, understand each argument and fix #N/A errors.",
    short: "Look up a price from a product code.",
    problem: "I have a price list. When someone gives me a product code I need the price, without scrolling through the list.",
    answer: 'Use VLOOKUP with FALSE for an exact match. =VLOOKUP("P104",A2:C6,3,FALSE) finds P104 in the first column of the table and returns the value from its third column, the price.',
    formula: '=VLOOKUP("P104",A2:C6,3,FALSE)',
    needs: "Every version of Excel",
    sheet: {
      title: "PriceList.xlsx",
      initial: {
        A1: "Code", B1: "Item", C1: "Price", D1: "Price of P104",
        A2: "P101", B2: "Keyboard", C2: "450",
        A3: "P102", B3: "Mouse", C3: "350",
        A4: "P103", B4: "Webcam", C4: "2499",
        A5: "P104", B5: "Headset", C5: "1799",
        A6: "P105", B6: "Monitor", C6: "7999",
      },
      cols: 4,
      rows: 6,
      widths: [6, 8, 6, 9],
      challenge: {
        cell: "D2",
        expected: 1799,
        prompt: "Find the price of product P104. Type a formula in the yellow cell.",
        hint: "The code is in the first column of the table A2 to C6, and the price is the 3rd column. Ask for an exact match with FALSE.",
        solution: '=VLOOKUP("P104",A2:C6,3,FALSE)',
      },
    },
    parts: [
      ["VLOOKUP(", "Looks down the first column of a table and returns a value from the same row."],
      ['"P104"', "What to find."],
      ["A2:C6", "The table. The code you search for must be in its first column."],
      ["3", "Which column of the table to return. Price is the third column."],
      ["FALSE", "Exact match only. Without it Excel guesses, and can return the wrong row."],
      [")", "Closes the function."],
    ],
    breaks: [
      ["#N/A", "The code is not in the first column, or it has a hidden space, or one list stores it as a number and the other as text."],
      ["It returns the wrong price", "The last argument was left out or set to TRUE, so Excel used an approximate match."],
      ["#REF!", "The column number is larger than the number of columns in the table."],
      ["The formula breaks when copied down", "Lock the table with dollar signs: $A$2:$C$6."],
    ],
    older: 'VLOOKUP works everywhere. In Excel 2021 and Microsoft 365, XLOOKUP is easier: =XLOOKUP("P104",A2:A6,C2:C6).',
    faq: [
      ["Why do I need FALSE at the end?", "FALSE asks for an exact match. TRUE, or leaving it out, finds the closest value and only works on sorted data."],
      ["Can VLOOKUP look to the left?", "No. The lookup column must be the first column in the table. Use XLOOKUP, or INDEX and MATCH, instead."],
    ],
    file: { file: "EasyExcelClass-lookup-mastery.xlsx", label: "Lookup Mastery practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "clean-names-trim-proper",
    nav: "TRIM and PROPER",
    title: "Clean messy names with TRIM and PROPER",
    metaTitle: "Clean Names in Excel with TRIM and PROPER",
    description: "Fix extra spaces and wrong capitals in a name list with TRIM and PROPER. Try it in a live sheet and learn what to do when it still looks wrong.",
    short: "Remove extra spaces and fix capital letters.",
    problem: "The names in this export have extra spaces and random capitals. I need a clean list before I mail it.",
    answer: 'Combine TRIM and PROPER. =PROPER(TRIM(A2)) first removes extra spaces, then fixes the capital letters, so "  riya   sharma " becomes "Riya Sharma".',
    formula: "=PROPER(TRIM(A2))",
    needs: "Every version of Excel",
    sheet: {
      title: "Names.xlsx",
      initial: {
        A1: "Raw name", B1: "Clean name",
        A2: "  riya   sharma ",
        A3: "ARJUN verma",
        A4: "meera  IYER",
        A5: "  kabir MEHTA ",
        A6: "sana khan",
      },
      cols: 2,
      rows: 6,
      widths: [11, 11],
      challenge: {
        cell: "B2",
        expected: "Riya Sharma",
        prompt: "Clean the first name. Type a formula in the yellow cell, then try the same formula in B3 to B6.",
        hint: "Use two functions together. TRIM removes the extra spaces, and PROPER fixes the capitals. Put TRIM inside PROPER.",
        solution: "=PROPER(TRIM(A2))",
      },
    },
    parts: [
      ["TRIM(", "Removes spaces at the start and end, and keeps just one space between words."],
      ["A2", "The messy cell."],
      [")", "Closes TRIM. It runs first because it is inside."],
      ["PROPER(", "Makes the first letter of every word a capital and the rest lowercase."],
    ],
    breaks: [
      ["It still looks wrong after TRIM", "The text may contain non-breaking spaces from a website or another system. TRIM does not remove those."],
      ["PROPER changes McDonald to Mcdonald", "PROPER lowercases every letter except the first of each word, so fix names like that by hand."],
      ["The clean names vanish when I delete column A", "The formulas depend on column A. Copy the clean column and use Paste Special > Values first."],
    ],
    older: "TRIM and PROPER work in every Excel version.",
    faq: [
      ["How do I clean the whole column?", "Type the formula in the first row, then double-click the small square at the bottom-right corner of the cell to fill it down."],
      ["Does TRIM remove all spaces?", "No. It removes extra spaces and leaves a single space between words. To remove every space use SUBSTITUTE."],
    ],
    file: { file: "EasyExcelClass-data-cleaning.xlsx", label: "Data Cleaning practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "pass-or-fail-if-function",
    nav: "IF function",
    title: "Show Pass or Fail with the IF function",
    metaTitle: "IF Formula in Excel: Pass or Fail Example",
    description: "Learn the IF function with a pass or fail example in a live sheet. See how the test works, and fix the common mistakes.",
    short: "Show Pass or Fail from the marks.",
    problem: "Marks are in a column. I need a Result column that says Pass if the marks are 40 or more, otherwise Fail.",
    answer: 'Use IF with a test. =IF(B2>=40,"Pass","Fail") shows Pass when the marks in B2 are 40 or more, and Fail otherwise.',
    formula: '=IF(B2>=40,"Pass","Fail")',
    needs: "Every version of Excel",
    sheet: {
      title: "Marks.xlsx",
      initial: {
        A1: "Student", B1: "Marks", C1: "Result",
        A2: "Aarav", B2: "56",
        A3: "Diya", B3: "38",
        A4: "Kabir", B4: "72",
        A5: "Meera", B5: "40",
      },
      cols: 3,
      rows: 5,
      widths: [8, 6, 7],
      challenge: {
        cell: "C2",
        expected: "Pass",
        prompt: "Show the result for Aarav. Type a formula in the yellow cell, then try the same formula for Diya, Kabir and Meera.",
        hint: "IF takes a test, a value when it is true and a value when it is false. The test is: are the marks 40 or more?",
        solution: '=IF(B2>=40,"Pass","Fail")',
      },
    },
    parts: [
      ["IF(", "Chooses between two results."],
      ["B2>=40", "The test. It is true when the marks are 40 or more."],
      ['"Pass"', "What to show when the test is true."],
      ['"Fail"', "What to show when the test is false."],
      [")", "Closes the function."],
    ],
    breaks: [
      ["Meera with 40 marks shows Fail", "You used > instead of >=. Greater than 40 leaves out exactly 40."],
      ["Everything shows Fail", "The marks are stored as text, not numbers."],
      ["#NAME?", "Pass or Fail is missing its quotes."],
    ],
    older: "IF works in every version. For three or more results use a nested IF, or IFS in Excel 2019 and later.",
    faq: [
      ["How do I check two conditions?", 'Combine IF with AND, for example =IF(AND(B2>=40,C2>=75),"Pass","Fail") needs both conditions to be true.'],
      ["Can IF return a number instead of text?", "Yes. The true and false values can be numbers, text, or another formula."],
    ],
    file: { file: "EasyExcelClass-formula-basics.xlsx", label: "Formula Basics practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "vlookup-returns-na-fix",
    nav: "VLOOKUP #N/A",
    title: "Fix VLOOKUP returning #N/A",
    metaTitle: "VLOOKUP Returns #N/A: Causes and Fixes",
    description: "Why VLOOKUP shows #N/A even when the value is in the list, and how to fix it with TRIM. Try the fix in a live sheet and learn the other causes.",
    short: "Fix the #N/A caused by a hidden space.",
    problem: "My VLOOKUP says #N/A, but I can see the code P104 in the price list. What is wrong?",
    answer: 'A hidden space after the code is the most common cause. The cell holds "P104 " with a trailing space, which is not the same as "P104". Wrap the lookup value in TRIM so VLOOKUP compares clean text.',
    formula: "=VLOOKUP(TRIM(D2),A2:C6,3,FALSE)",
    needs: "Every version of Excel",
    sheet: {
      title: "PriceList.xlsx",
      initial: {
        A1: "Code", B1: "Item", C1: "Price", D1: "Code to find", E1: "Price",
        A2: "P101", B2: "Keyboard", C2: "450", D2: "P104 ",
        A3: "P102", B3: "Mouse", C3: "350",
        A4: "P103", B4: "Webcam", C4: "2499",
        A5: "P104", B5: "Headset", C5: "1799",
        A6: "P105", B6: "Monitor", C6: "7999",
      },
      cols: 5,
      rows: 6,
      widths: [6, 8, 6, 9, 7],
      challenge: {
        cell: "E2",
        expected: 1799,
        prompt: "D2 holds the code P104 with a hidden space after it. Find its price in E2. First try a plain VLOOKUP on D2 and see the error, then fix it.",
        hint: "VLOOKUP cannot match \"P104 \" with a space. Clean the lookup value with TRIM before searching: VLOOKUP(TRIM(D2), ...).",
        solution: "=VLOOKUP(TRIM(D2),A2:C6,3,FALSE)",
      },
    },
    parts: [
      ["TRIM(D2)", "Removes the hidden space from the code you are searching for."],
      ["VLOOKUP(", "Looks for that clean code in the first column of the table."],
      ["A2:C6", "The price list. The code must be in its first column."],
      ["3", "Return the third column, which is Price."],
      ["FALSE", "Exact match only."],
    ],
    breaks: [
      ["Still #N/A after TRIM", "The space may be a non-breaking space copied from a website or another system. TRIM does not remove those. Replace it with SUBSTITUTE(D2,CHAR(160),\" \") first."],
      ["#N/A because one list holds numbers and the other text", "Numbers align right and text aligns left. Convert both lists to the same type before looking up."],
      ["#N/A because the code really is not in the table", "Check the spelling, or wrap the formula in IFERROR to show a friendly message."],
      ["#N/A when the code is not in the first column", "VLOOKUP only searches the first column of its table. Use XLOOKUP, or INDEX and MATCH, instead."],
    ],
    older: "TRIM and VLOOKUP work in every Excel version. XLOOKUP in Excel 2021 and Microsoft 365 needs the same clean data.",
    faq: [
      ["How do I find a hidden space?", "Compare =LEN(D2) with =LEN(TRIM(D2)). If the first number is larger, there are extra spaces."],
      ["Should I use IFERROR to hide the #N/A?", "Only after you know why it happens. IFERROR also hides real mistakes, such as a misspelt code."],
    ],
    file: { file: "EasyExcelClass-lookup-mastery.xlsx", label: "Lookup Mastery practice sheet" },
    modified: MODIFIED,
  },
  {
    slug: "fix-div-0-error-iferror",
    nav: "#DIV/0! fix",
    title: "Fix the #DIV/0! error with IFERROR",
    metaTitle: "Fix #DIV/0! in Excel with IFERROR",
    description: "Why Excel shows #DIV/0! and how to replace it with a clear message using IFERROR or IF. Try it in a live sheet and see the common causes.",
    short: "Replace #DIV/0! with a clear message.",
    problem: "My revenue per unit column shows #DIV/0! for products with no sales. I need it to say something useful.",
    answer: "#DIV/0! means a formula is dividing by zero or by an empty cell. Wrap the division in IFERROR to show your own message instead, or use IF to check the divisor first.",
    formula: '=IFERROR(B2/C2,"No units")',
    needs: "Excel 2007 and later",
    sheet: {
      title: "Revenue.xlsx",
      initial: {
        A1: "Product", B1: "Revenue", C1: "Units", D1: "Per unit",
        A2: "Headset", B2: "0", C2: "0",
        A3: "Mouse", B3: "3500", C3: "10",
        A4: "Webcam", B4: "12495", C4: "5",
      },
      cols: 4,
      rows: 4,
      widths: [8, 7, 6, 8],
      challenge: {
        cell: "D2",
        expected: "No units",
        prompt: "Divide revenue by units in D2 and show the text No units when it fails. Try plain B2/C2 first to see the error. Then fill D3 and D4 too.",
        hint: "IFERROR(value, message) returns the message when the value is an error. The value here is B2/C2, and the message is the text No units in quotes.",
        solution: '=IFERROR(B2/C2,"No units")',
      },
    },
    parts: [
      ["B2/C2", "Revenue divided by units. This is the part that fails when units is 0."],
      ["IFERROR(", "Returns the first value, unless it is an error. Then it returns the second value."],
      ['"No units"', "What to show instead of the error. Text always goes inside double quotes."],
    ],
    breaks: [
      ["Real mistakes are hidden", 'IFERROR hides every error, including a wrong cell reference. When you only want to handle zero, use IF(C2=0,"No units",B2/C2) so other errors stay visible.'],
      ["#DIV/0! from an empty cell", "An empty cell counts as zero in a division. Check that the units column is filled in."],
      ["AVERAGE shows #DIV/0!", "AVERAGE of a range with no numbers divides by zero. Wrap it in IFERROR, or check COUNT first."],
    ],
    older: "IFERROR works in Excel 2007 and later. In older files use IF(ISERROR(B2/C2),\"No units\",B2/C2).",
    faq: [
      ["IFERROR or IF: which is better?", "Use IF when you only want to catch division by zero, because other errors stay visible and help you find mistakes. Use IFERROR when you just want a clean result."],
      ["Can I show a blank instead of text?", 'Yes. Return an empty string: =IFERROR(B2/C2,""). The cell looks empty but still contains a formula.'],
    ],
    file: { file: "EasyExcelClass-formula-basics.xlsx", label: "Formula Basics practice sheet" },
    modified: MODIFIED,
  },
];

export const getLesson = (slug: string): Lesson | undefined => LESSONS.find((l) => l.slug === slug);
