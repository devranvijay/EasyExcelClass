// Base URL used for canonicals, the sitemap, robots.txt and structured data. In order of preference:
// 1. NEXT_PUBLIC_SITE_URL, if you set it explicitly
// 2. Vercel's production domain (your custom domain once you connect one, otherwise the *.vercel.app address)
// 3. the live *.vercel.app address
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "https://easyexcelclass.vercel.app");
export const SITE_NAME = "EasyExcelClass";
export const CHANNEL_ID = "UCr3sV6znb1_c2-9dv5yNA0A";
export const YOUTUBE = "https://www.youtube.com/@EasyExcelClass";
export const YOUTUBE_SUBSCRIBE = `${YOUTUBE}?sub_confirmation=1`;
export const INSTAGRAM = "https://www.instagram.com/easyexcelclass/";
// Set a public contact email (ideally on your own domain). The Contact page shows it only when this is not empty.
export const CONTACT_EMAIL = "";

export const TITLE = "Learn Excel Free – Formulas, Pivot Tables | EasyExcelClass";
export const DESCRIPTION =
  "Practical Excel for office work. Free video lessons, 8 downloadable practice sheets and interview prep: formulas, VLOOKUP, XLOOKUP, pivot tables and shortcuts.";

export const FAQ: [string, string][] = [
  ["What is in the free practice sheets?", "Eight Excel workbooks: shortcuts, formulas, logic and dates, data cleaning, lookups, pivot tables, a loan EMI model and interview prep. Each has a task list, a Practice tab and an Answers tab."],
  ["How do I get them?", "Download them from the Free practice sheets section on this page. No sign-up needed."],
  ["Is EasyExcelClass free?", "Yes. All lessons are free on our YouTube channel, and the formula practice tool on this site is free to use."],
  ["Do I need any Excel experience?", "No. We start from the basics and build up step by step, from your first SUM to pivot tables and dashboards."],
  ["Which Excel version do I need?", "Any recent version works. We mention it in the lesson when a function, like XLOOKUP, needs Microsoft 365 or Excel 2021."],
  ["How often are new lessons posted?", "New videos and Shorts go up on the EasyExcelClass YouTube channel. Subscribe and turn on notifications so you don't miss one."],
];
