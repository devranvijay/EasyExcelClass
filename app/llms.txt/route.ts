import { GUIDES } from "@/lib/guides";
import { LESSONS } from "@/lib/lessons";
import { SHEETS } from "@/lib/sheets";
import { DESCRIPTION, INSTAGRAM, SITE_NAME, SITE_URL, YOUTUBE } from "@/lib/site";

// Plain-text summary for AI assistants and answer engines (llms.txt convention).
export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${DESCRIPTION}`,
    "",
    "EasyExcelClass teaches practical Excel for office work through free YouTube lessons, downloadable practice workbooks and short written guides.",
    "",
    "## Lessons (one problem each, with a live sheet)",
    ...LESSONS.map((l) => `- [${l.title}](${SITE_URL}/fix/${l.slug}): ${l.description}`),
    "",
    "## Guides",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    "",
    "## Free practice sheets (.xlsx)",
    ...SHEETS.map((s) => `- [${s.title}](${SITE_URL}/sheets/${s.file}): ${s.blurb}`),
    "",
    "## Reference",
    `- [Excel shortcuts for Windows and Mac](${SITE_URL}/shortcuts): keyboard shortcuts side by side.`,
    `- [About](${SITE_URL}/about): who we are and how formulas are checked.`,
    "",
    "## Channels",
    `- Instagram: ${INSTAGRAM}`,
    `- YouTube: ${YOUTUBE}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
