/** Questions as native disclosure widgets: collapsed by default (first one open), still fully in the page for search engines. */
export default function FaqList({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group py-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {q}
            <span className="text-2xl text-brand transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" aria-hidden>+</span>
          </summary>
          <p className="mt-2 text-lg leading-relaxed text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}
