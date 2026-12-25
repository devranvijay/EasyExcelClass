import Image from "next/image";
import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import HeaderNav from "./HeaderNav";
import SearchPalette from "./SearchPalette";
import { SocialIconLinks } from "./SocialLinks";

const LEARN = [
  ["Problems solved", "/fix"],
  ["Free practice files", "/files"],
  ["Excel guides", "/guides"],
  ["Shortcuts", "/shortcuts"],
];

const COMPANY = [
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy"],
];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const footLink = "transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function SiteHeader() {
  return (
    <header className="glass sticky top-0 z-40 bg-white/72 pt-[env(safe-area-inset-top)] backdrop-blur-xl [backdrop-filter:blur(20px)_saturate(180%)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className={`flex items-center gap-2 rounded-lg font-semibold tracking-tight ${ring}`}>
          <Image src="/logo.png" alt="" width={28} height={28} className="rounded-md" priority />
          EasyExcelClass
        </Link>
        <HeaderNav />
        <div className="flex items-center gap-1 sm:gap-2">
          <SearchPalette />
          <SocialIconLinks />
        </div>
      </div>
    </header>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="font-medium text-white">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map(([label, href]) => (
          <li key={href + label}>
            <Link href={href} className={footLink}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] pt-14 text-sm text-white/70 md:pb-8">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="flex items-center gap-2.5 text-base font-semibold text-white">
            <Image src="/logo.png" alt="" width={32} height={32} className="rounded-lg" />
            EasyExcelClass
          </p>
          <p className="mt-4 max-w-xs text-base leading-relaxed">
            Practical Excel for office work. Free lessons, practice files and live formula examples.
          </p>
          <SocialIconLinks tone="dark" className="mt-5" />
        </div>
        <FooterColumn title="Learn" links={LEARN} />
        <FooterColumn title="Popular problems" links={LESSONS.map((l) => [l.nav, `/fix/${l.slug}`])} />
        <FooterColumn title="Company" links={COMPANY} />
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-4 pt-6">
        <p>© 2026 EasyExcelClass. All rights reserved.</p>
        <p className="flex gap-6">
          <Link href="/privacy" className={footLink}>Privacy</Link>
          <Link href="/contact" className={footLink}>Contact</Link>
          <Link href="/sitemap.xml" className={footLink}>Sitemap</Link>
        </p>
      </div>
    </footer>
  );
}
