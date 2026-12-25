"use client";

import { useState } from "react";

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Download link that confirms the tap for a moment, so it never feels like nothing happened. */
export default function DownloadButton({ href, title }: { href: string; title: string }) {
  const [started, setStarted] = useState(false);

  return (
    <a
      href={href}
      download
      aria-label={`Download ${title}`}
      onClick={() => {
        setStarted(true);
        window.setTimeout(() => setStarted(false), 2000);
      }}
      className="inline-flex min-h-11 min-w-[8.75rem] items-center justify-center gap-2 rounded-full px-5 text-sm font-medium ring-1 ring-black/20 transition duration-100 hover:bg-brand hover:text-white hover:ring-brand group-hover:ring-brand/60 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand data-[started=true]:bg-brand data-[started=true]:text-white data-[started=true]:ring-brand"
      data-started={started}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden {...icon}>
        {started ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" />}
      </svg>
      <span aria-live="polite">{started ? "Downloading" : "Download"}</span>
    </a>
  );
}
