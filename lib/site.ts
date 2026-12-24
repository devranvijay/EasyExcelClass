// Set NEXT_PUBLIC_SITE_URL in production (e.g. https://easyexcelclass.com)
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://easyexcelclass.com";
export const SITE_NAME = "EasyExcelClass";
export const CHANNEL_ID = "UCr3sV6znb1_c2-9dv5yNA0A";
export const YOUTUBE = "https://www.youtube.com/@EasyExcelClass";
export const YOUTUBE_SUBSCRIBE = `${YOUTUBE}?sub_confirmation=1`;
// TODO: add the Instagram profile URL when ready; the link is hidden while empty
export const INSTAGRAM = "";

export const TITLE = "Learn Excel Free – Formulas, Pivot Tables | EasyExcelClass";
export const DESCRIPTION =
  "Learn Excel step by step with free video lessons and a hands-on formula practice tool. VLOOKUP, XLOOKUP, IF, pivot tables, dashboards and more.";

export const FAQ: [string, string][] = [
  ["Is EasyExcelClass free?", "Yes. All lessons are free on our YouTube channel, and the formula practice tool on this site is free to use."],
  ["Do I need any Excel experience?", "No. We start from the basics and build up step by step, from your first SUM to pivot tables and dashboards."],
  ["Which Excel version do I need?", "Any recent version works. We mention it in the lesson when a function, like XLOOKUP, needs Microsoft 365 or Excel 2021."],
  ["How often are new lessons posted?", "New videos and Shorts go up on the EasyExcelClass YouTube channel. Subscribe and turn on notifications so you don't miss one."],
];
