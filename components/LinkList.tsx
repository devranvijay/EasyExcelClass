import Link from "next/link";

export type LinkItem = {
  href: string;
  title: string;
  description: string;
  /** Second column: a formula (mono) or a file name */
  aside: string;
  asideMono?: boolean;
  action: string;
};

// Same grid on the header row and every row so the columns line up.
const COLUMNS = "md:grid-cols-[3.25rem_minmax(0,1fr)_20rem_7.5rem]";

/** A list of pages laid out like a spreadsheet: row-number gutter, hairline rows, whole row is the link. */
export default function LinkList({ items, labels }: { items: LinkItem[]; labels: [string, string] }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/10">
      <div aria-hidden className={`hidden border-b border-black/10 bg-soft text-xs font-medium uppercase tracking-wide text-muted md:grid ${COLUMNS}`}>
        <div className="py-3" />
        <div className="px-5 py-3">{labels[0]}</div>
        <div className="px-5 py-3">{labels[1]}</div>
        <div className="px-5 py-3" />
      </div>
      <ul>
        {items.map((it, i) => (
          <li key={it.href} className="border-b border-black/10 last:border-b-0">
            <Link
              href={it.href}
              className={`group grid transition-colors hover:bg-brand-tint/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand ${COLUMNS}`}
            >
              <div className="hidden items-center justify-center border-r border-black/10 bg-soft font-mono text-xs text-muted md:flex">{i + 1}</div>

              <div className="px-4 pb-3 pt-5 sm:px-5 md:py-5">
                <p className="font-mono text-xs text-brand md:hidden">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="line-clamp-2 font-semibold leading-snug tracking-tight">{it.title}</h3>
                <p className="mt-1 line-clamp-2 text-muted md:line-clamp-none">{it.description}</p>
              </div>

              <div className="flex items-center justify-between gap-3 px-4 pb-5 sm:px-5 md:contents">
                <p
                  className={`min-w-0 text-sm md:flex md:items-center md:px-5 ${it.asideMono ? "truncate font-mono text-ink" : "line-clamp-2 text-muted"}`}
                  title={it.aside}
                >
                  {it.aside}
                </p>
                <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand md:justify-end md:px-5">
                  {it.action}
                  <span aria-hidden className="transition-transform duration-100 group-hover:translate-x-0.5">&rsaquo;</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
