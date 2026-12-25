import { sheetSizeKb } from "@/lib/sheets";
import type { PracticeSheet } from "@/lib/sheets";
import DownloadButton from "./DownloadButton";

type Row = { sheet: PracticeSheet; n: number };

// Same column template on the header row and every file row so they line up.
const COLUMNS = "md:grid-cols-[3.25rem_minmax(0,1fr)_11rem_10.5rem]";

function SheetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M12 12.5V18" />
    </svg>
  );
}

/** Practice workbooks laid out like a spreadsheet: row-number gutter, hairline rows, real file sizes. */
export default function FileList({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/10">
      <div aria-hidden className={`hidden border-b border-black/10 bg-soft text-xs font-medium uppercase tracking-wide text-muted md:grid ${COLUMNS}`}>
        <div className="py-3" />
        <div className="px-5 py-3">Workbook</div>
        <div className="px-5 py-3">Level</div>
        <div className="px-5 py-3" />
      </div>
      <ul>
        {rows.map(({ sheet: s, n }) => {
          const kb = sheetSizeKb(s.file);
          return (
            <li key={s.file} className={`group grid border-b border-black/10 transition-colors last:border-b-0 hover:bg-brand-tint/40 ${COLUMNS}`}>
              <div className="hidden items-center justify-center border-r border-black/10 bg-soft font-mono text-xs text-muted md:flex">{n}</div>

              <div className="flex gap-4 px-4 pb-3 pt-5 sm:px-5 md:py-5">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                  <SheetIcon />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-brand md:hidden">{String(n).padStart(2, "0")}</p>
                  <h3 className="line-clamp-2 font-semibold leading-snug tracking-tight">{s.title}</h3>
                  <p className="mt-1 line-clamp-2 text-muted md:line-clamp-none">{s.blurb}</p>
                  <p className="mt-2 font-mono text-xs text-muted">{s.skills.join(" · ")}</p>
                </div>
              </div>

              {/* On phones level/size and the button share one line; on desktop they become their own columns. */}
              <div className="flex items-center justify-between gap-3 px-4 pb-5 sm:px-5 md:contents">
              <div className="md:flex md:flex-col md:justify-center md:px-5">
                <p className="text-sm font-medium">{s.level}</p>
                <p className="text-xs text-muted">XLSX{kb ? ` · ${kb} KB` : ""}</p>
              </div>

              <div className="shrink-0 md:flex md:items-center md:justify-end md:px-5">
                <DownloadButton href={`/sheets/${s.file}`} title={s.title} />
              </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
