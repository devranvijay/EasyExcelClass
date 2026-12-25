"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const icon = (d: string): ReactNode => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const TABS: { label: string; href: string; icon: ReactNode; match?: string }[] = [
  { label: "Home", href: "/", icon: icon("M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10") },
  { label: "Problems", href: "/fix", match: "/fix", icon: icon("M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2") },
  { label: "Files", href: "/files", match: "/files", icon: icon("M4 4h16v16H4zM4 10h16M4 15h16M10 4v16") },
  { label: "Practice", href: "/#practice", icon: icon("M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11zM14.5 6.5l3 3") },
  { label: "Guides", href: "/guides", match: "/guides", icon: icon("M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 20a3 3 0 0 1-3-3") },
];

/** App-style bottom navigation, mobile only. Respects the device safe area (home indicator). */
export default function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="glass fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/80 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl [backdrop-filter:blur(20px)_saturate(180%)] md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {TABS.map((t) => {
          const active = t.match ? pathname.startsWith(t.match) : t.href === "/" && pathname === "/";
          return (
            <li key={t.label} className="flex-1">
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-transform duration-100 active:scale-95 ${active ? "text-brand" : "text-muted"}`}
              >
                {t.icon}
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
