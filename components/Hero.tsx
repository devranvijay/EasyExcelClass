"use client";

import { MotionConfig, motion } from "motion/react";
import Link from "next/link";
import BackgroundBoxes from "./BackgroundBoxes";
import LiveSheet from "./LiveSheet";
import { SPRING } from "./Motion";
import { SocialButtons } from "./SocialLinks";

const SALES = {
  A1: "Region", B1: "Units", C1: "Revenue",
  A2: "North", B2: "120", C2: "12000",
  A3: "South", B3: "95", C3: "9500",
  A4: "East", B4: "143", C4: "14300",
  A5: "West", B5: "78", C5: "7800",
  A6: "Total", B6: "=SUM(B2:B5)", C6: "=SUM(C2:C5)",
  A8: "Highest",
};

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <BackgroundBoxes className="bg-gradient-to-b from-brand-tint/60 to-white">
        <section className="px-4 pt-12 text-center sm:pt-28">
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
            className="mx-auto mt-4 max-w-xl text-balance text-lg leading-snug text-muted sm:mt-6 sm:text-2xl"
          >
            Practical Excel for office work. One real task solved in 30 seconds: formulas, shortcuts and interview questions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.24 }}
            className="mt-6 flex flex-col items-center gap-3 sm:mt-9"
          >
            <Link
              href="/files"
              className="flex min-h-12 items-center rounded-full bg-brand px-7 text-lg font-medium text-white transition-transform duration-100 hover:bg-brand-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Get the free practice files
            </Link>
            <SocialButtons className="justify-center" />
          </motion.div>

          <p className="mt-6 text-sm font-medium text-muted sm:mt-16">This is a working spreadsheet. Click a cell and type.</p>
          <div className="mx-auto mt-3 max-w-3xl pb-12 sm:pb-20">
            <LiveSheet
              title="Sales.xlsx"
              initial={SALES}
              cols={3}
              rows={8}
              widths={[8, 7, 8]}
              challenge={{
                cell: "C8",
                expected: 14300,
                prompt: "Find the highest revenue. Type a formula in the yellow cell.",
                hint: "MAX returns the biggest number in a range. Use it on the Revenue column, C2 to C5.",
                solution: "=MAX(C2:C5)",
              }}
            />
          </div>
        </section>
      </BackgroundBoxes>
    </MotionConfig>
  );
}
