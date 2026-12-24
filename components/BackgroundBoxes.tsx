"use client";

// Adapted from 21st.dev "Background Boxes" by @amankaushik481
// https://21st.dev/@amankaushik481/components/background-boxes
// Changes: removed shadcn Button/cn dependencies, recoloured for EasyExcelClass.
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

type Geometry = { cols: number; rows: number; cell: number; gw: number; gh: number };

type Props = {
  /** 1 draws 64px boxes, 2 draws them half the size. */
  density?: number;
  colors?: string[];
  /** Seconds a lit box takes to fade back. */
  fade?: number;
  /** Boxes that light on their own each second while nobody hovers. 0 disables. */
  idle?: number;
  /** Tilt of the grid in degrees: skewX, skewY. */
  skew?: [number, number];
  className?: string;
  children?: ReactNode;
};

const GREENS = ["#107c41", "#34c483", "#0b5c30", "#5fd39a", "#1a9e5a"];

export default function BackgroundBoxes({
  density = 1,
  colors = GREENS,
  fade = 1.6,
  idle = 2,
  skew = [-24, 12],
  className = "",
  children,
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "80px" });
  const gridRef = useRef<HTMLDivElement>(null);
  const current = useRef(-1);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const cell = Math.max(12, Math.round(64 / Math.max(0.25, density)));
  const [sx, sy] = skew;
  const ta = Math.tan((sx * Math.PI) / 180);
  const tb = Math.tan((sy * Math.PI) / 180);

  // Measure on the client only, so the server renders an empty grid and hydration matches.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect;
      const cols = Math.ceil((w * 1.6) / cell) + 1;
      const rows = Math.ceil((h * 2.1) / cell) + 1;
      setGeo((g) =>
        g && g.cols === cols && g.rows === rows && g.cell === cell
          ? g
          : { cols, rows, cell, gw: cols * cell, gh: rows * cell },
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [cell]);

  const boxAt = (i: number) => gridRef.current?.children[i] as HTMLElement | undefined;
  const light = (i: number, pct: number) => {
    const el = boxAt(i);
    if (!el) return;
    el.style.transitionDuration = "0s";
    el.style.backgroundColor = `color-mix(in oklch, var(--c) ${pct}%, transparent)`;
  };
  const release = (i: number) => {
    const el = boxAt(i);
    if (!el) return;
    void getComputedStyle(el).backgroundColor; // flush lit state so there is something to transition from
    el.style.transitionDuration = "";
    el.style.backgroundColor = "";
  };

  // Idle flicker: a box near the middle lights and lets go, on a fixed pseudo-random walk.
  useEffect(() => {
    if (!geo || reduce || !inView || idle <= 0) return;
    let seed = 3;
    const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const tick = () => {
      if (document.hidden) return;
      const col = Math.floor(geo.cols * (0.22 + 0.56 * rand()));
      const row = Math.floor(geo.rows * (0.28 + 0.44 * rand()));
      const i = row * geo.cols + col;
      if (i === current.current) return;
      light(i, 54);
      requestAnimationFrame(() => {
        if (i !== current.current) release(i);
      });
    };
    const timer = window.setInterval(tick, Math.max(120, 1000 / idle));
    return () => window.clearInterval(timer);
    // light and release only touch refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo, reduce, inView, idle]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !geo) return;
    const r = el.getBoundingClientRect();
    // Pointer relative to the panel centre, through the inverse skew, into grid space.
    const qx = e.clientX - r.left - r.width / 2;
    const qy = e.clientY - r.top - r.height / 2;
    const px = qx - ta * qy + geo.gw / 2;
    const py = -tb * qx + (1 + ta * tb) * qy + geo.gh / 2;
    const col = Math.floor(px / geo.cell);
    const row = Math.floor(py / geo.cell);
    const idx = col < 0 || row < 0 || col >= geo.cols || row >= geo.rows ? -1 : row * geo.cols + col;
    if (idx === current.current) return;
    if (current.current >= 0) release(current.current);
    current.current = idx;
    if (idx < 0) return;
    light(idx, 64);
    const around = [
      col > 0 ? idx - 1 : -1,
      col < geo.cols - 1 ? idx + 1 : -1,
      row > 0 ? idx - geo.cols : -1,
      row < geo.rows - 1 ? idx + geo.cols : -1,
    ];
    for (const n of around) if (n >= 0) light(n, 26);
    requestAnimationFrame(() => {
      for (const n of around) if (n >= 0 && n !== current.current) release(n);
    });
  };
  const onPointerLeave = () => {
    if (current.current >= 0) release(current.current);
    current.current = -1;
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerLeave}
      className={`relative isolate w-full overflow-hidden ${className}`}
      style={{ "--bb-fade": reduce ? "0s" : `${Math.max(0, fade)}s` } as CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          maskImage: "radial-gradient(120% 100% at 50% 30%, black 20%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(120% 100% at 50% 30%, black 20%, transparent 85%)",
        }}
      >
        {geo && (
          <div
            ref={gridRef}
            className="absolute left-1/2 top-1/2 grid border-l border-t border-black/[0.07] will-change-transform"
            style={{
              width: geo.gw,
              height: geo.gh,
              gridTemplateColumns: `repeat(${geo.cols}, ${geo.cell}px)`,
              gridAutoRows: `${geo.cell}px`,
              transform: `translate(-50%, -50%) skewX(${sx}deg) skewY(${sy}deg)`,
            }}
          >
            {Array.from({ length: geo.cols * geo.rows }, (_, i) => {
              const col = i % geo.cols;
              const row = (i - col) / geo.cols;
              const c = colors[(col * 7 + row * 11 + ((col * row) % 3)) % colors.length];
              return (
                <div
                  key={i}
                  className="bb-box border-b border-r border-black/[0.07]"
                  style={{ "--c": c } as CSSProperties}
                />
              );
            })}
          </div>
        )}
      </div>
      <div className="relative z-10">{children}</div>
      <style>{`.bb-box{transition:background-color var(--bb-fade,1.6s) cubic-bezier(0.3,0,0.8,0.15)}`}</style>
    </div>
  );
}
