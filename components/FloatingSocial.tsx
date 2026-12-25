"use client";

import { useEffect, useState } from "react";
import { INSTAGRAM, YOUTUBE_SUBSCRIBE } from "@/lib/site";
import { InstagramIcon, YouTubeIcon } from "./SocialLinks";

const base =
  "group relative grid size-11 place-items-center md:size-12 rounded-full text-white shadow-lg ring-1 ring-black/5 transition-transform duration-100 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none";

const tip =
  "pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block";

const IDLE_MS = 700;
const SCROLL_STEP = 6;

/**
 * Floating Instagram and YouTube buttons (in that order), identical in size and weight.
 * Vertical on desktop. On phones a compact pair above the tab bar that slides away while scrolling down
 * (so it never covers content you are reading) and returns on scroll up or when scrolling stops.
 */
export default function FloatingSocial() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let timer: number | undefined;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + SCROLL_STEP && y > 120) setHidden(true);
      else if (y < last - SCROLL_STEP) setHidden(false);
      last = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHidden(false), IDLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-3 z-40 flex flex-row gap-2 transition-[transform,opacity] duration-300 md:bottom-6 md:right-6 md:flex-col md:gap-3 md:translate-y-0 md:opacity-100 ${
        hidden ? "pointer-events-none translate-y-6 opacity-0" : ""
      }`}
    >
      {INSTAGRAM && (
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener"
          aria-label="Follow on Instagram"
          className={`${base} bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]`}
        >
          <InstagramIcon className="size-6" />
          <span className={tip}>Follow on Instagram</span>
        </a>
      )}
      <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" aria-label="Watch on YouTube" className={`${base} bg-[#FF0000]`}>
        <YouTubeIcon className="size-6" />
        <span className={tip}>Watch on YouTube</span>
      </a>
    </div>
  );
}
