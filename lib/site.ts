// Set NEXT_PUBLIC_SITE_URL in production (e.g. https://easyexcelclass.com)
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://easyexcelclass.com";
export const SITE_NAME = "EasyExcelClass";
export const CHANNEL_ID = "UCr3sV6znb1_c2-9dv5yNA0A";
export const YOUTUBE = "https://www.youtube.com/@EasyExcelClass";
export const YOUTUBE_SUBSCRIBE = `${YOUTUBE}?sub_confirmation=1`;
export const INSTAGRAM = "https://www.instagram.com/easyexcelclass/";

export const TITLE = "Learn Excel Free – Formulas, Pivot Tables | EasyExcelClass";
export const DESCRIPTION =
  "Excel in Hinglish for office work. Free video lessons, downloadable practice sheets and a formula practice tool: VLOOKUP, XLOOKUP, IF, pivot tables and interview questions.";

export const FAQ: [string, string][] = [
  ["Are the lessons in Hindi or English?", "Hinglish, a mix of Hindi and English, so office formulas and shortcuts are easy to follow."],
  ["How do I get the free practice sheets?", "Download them from the Free practice sheets section on this page. Each file has a Practice tab, an Answers tab and a task list."],
  ["Is EasyExcelClass free?", "Yes. All lessons are free on our YouTube channel, and the formula practice tool on this site is free to use."],
  ["Do I need any Excel experience?", "No. We start from the basics and build up step by step, from your first SUM to pivot tables and dashboards."],
  ["Which Excel version do I need?", "Any recent version works. We mention it in the lesson when a function, like XLOOKUP, needs Microsoft 365 or Excel 2021."],
  ["How often are new lessons posted?", "New videos and Shorts go up on the EasyExcelClass YouTube channel. Subscribe and turn on notifications so you don't miss one."],
];
