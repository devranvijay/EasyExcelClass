import type { ReactNode } from "react";

/** Title banner for index pages, with the faint brand grid pattern behind it. */
export default function PageHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="pattern-light pattern-fade border-b border-black/10 bg-soft">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
        <h1 className="display text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">{description}</p>
        {children}
      </div>
    </header>
  );
}
