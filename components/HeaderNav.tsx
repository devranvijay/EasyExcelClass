"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  ["Problems", "/fix"],
  ["Files", "/files"],
  ["Shortcuts", "/shortcuts"],
  ["Guides", "/guides"],
  ["Practice", "/#practice"],
];

/** Desktop navigation with the current section marked (underline + aria-current). */
export default function HeaderNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden gap-8 text-sm lg:flex">
      {NAV.map(([label, href]) => {
        const active = !href.includes("#") && pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`relative py-1 transition-colors ${active ? "font-medium text-ink" : "text-muted hover:text-ink"}`}
          >
            {label}
            {active && <span aria-hidden className="absolute inset-x-0 -bottom-3.5 h-0.5 rounded-full bg-brand" />}
          </Link>
        );
      })}
    </nav>
  );
}
