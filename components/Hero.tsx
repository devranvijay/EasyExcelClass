"use client";

import { MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { YOUTUBE_SUBSCRIBE } from "@/lib/site";
import BackgroundBoxes from "./BackgroundBoxes";
import { SPRING } from "./Motion";

const ROWS: [string, number, string][] = [
  ["North", 120, "12,000"],
  ["South", 95, "9,500"],
  ["East", 143, "14,300"],
  ["West", 78, "7,800"],
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 25%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const rotateX = useTransform(progress, [0, 1], [14, 0]);
  const scale = useTransform(progress, [0, 1], [0.94, 1]);

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundBoxes className="bg-gradient-to-b from-brand-tint/60 to-white">
      <section className="px-4 pt-20 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="text-lg font-semibold text-brand"
        >
          EasyExcelClass
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.08 }}
          className="mx-auto mt-3 max-w-4xl text-balance text-5xl font-semibold leading-[1.03] tracking-[-0.035em] sm:text-7xl lg:text-8xl"
        >
          Excel, made <span className="text-brand">easy.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.16 }}
          className="mx-auto mt-6 max-w-xl text-balance text-xl leading-snug text-muted sm:text-2xl"
        >
          Hinglish mein, office waalon ke liye. 30 sec mein ek kaam ka solution: formulas, shortcuts aur interview questions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={YOUTUBE_SUBSCRIBE}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-brand px-7 py-3 text-lg font-medium text-white transition-transform duration-100 hover:bg-brand-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Subscribe on YouTube
          </a>
          <a
            href="#sheets"
            className="rounded-full px-5 py-3 text-lg font-medium text-brand transition-transform duration-100 hover:underline active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Free practice sheets &rsaquo;
          </a>
        </motion.div>

        <div ref={ref} className="mx-auto mt-16 max-w-3xl [perspective:1400px]" aria-hidden>
          <motion.div
            style={{ rotateX, scale, transformOrigin: "center top" }}
            className="overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-[0_30px_80px_-20px_rgba(16,124,65,0.35)]"
          >
            <div className="flex items-center gap-2 bg-brand px-5 py-3 text-sm font-medium text-white">
              <span className="size-2.5 rounded-full bg-white/40" />
              <span className="size-2.5 rounded-full bg-white/40" />
              <span className="size-2.5 rounded-full bg-white/40" />
              <span className="ml-3">Sales.xlsx</span>
            </div>
            <table className="w-full text-base">
              <thead>
                <tr className="bg-brand-tint text-left text-muted">
                  <th className="px-6 py-3 font-medium">Region</th>
                  <th className="px-6 py-3 font-medium">Units</th>
                  <th className="px-6 py-3 text-right font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {ROWS.map(([r, u, v]) => (
                  <tr key={r} className="border-t border-black/5">
                    <td className="px-6 py-3">{r}</td>
                    <td className="px-6 py-3">{u}</td>
                    <td className="px-6 py-3 text-right">{v}</td>
                  </tr>
                ))}
                <tr className="border-t border-black/10 bg-brand-tint/70 font-semibold">
                  <td className="px-6 py-3">Total</td>
                  <td className="px-6 py-3">436</td>
                  <td className="px-6 py-3 text-right text-brand">43,600</td>
                </tr>
              </tbody>
            </table>
            <div className="border-t border-black/10 px-6 py-3 font-mono text-sm text-muted">fx &nbsp;=SUM(C2:C5)</div>
          </motion.div>
        </div>
      </section>
      </BackgroundBoxes>
    </MotionConfig>
  );
}
