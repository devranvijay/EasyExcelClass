"use client";

import { useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { columnLabel, createEvaluator, formatScalar, isError } from "@/lib/formula";
import type { Grid, Scalar } from "@/lib/formula";

export type Challenge = {
  cell: string;
  expected: number | string | boolean;
  prompt: string;
  hint?: string;
  solution: string;
};

type Props = {
  title: string;
  initial: Grid;
  cols: number;
  rows: number;
  /** column widths in rem, one per column */
  widths?: number[];
  challenge?: Challenge;
  caption?: string;
};

type Pos = { c: number; r: number };

const colNum = (letters: string) => [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
const parseAddr = (a: string): Pos => {
  const m = /^([A-Z]+)(\d+)$/.exec(a)!;
  return { c: colNum(m[1]), r: Number(m[2]) };
};
const toAddr = (p: Pos) => `${columnLabel(p.c)}${p.r}`;

function matches(v: Scalar, expected: Challenge["expected"]) {
  if (typeof expected === "number") return typeof v === "number" && Math.abs(v - expected) < 1e-9;
  if (typeof expected === "string") return typeof v === "string" && v.trim() === expected;
  return v === expected;
}

const btn =
  "min-h-10 rounded-full px-4 text-sm font-medium transition-transform duration-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** An editable mini spreadsheet: click a cell, type a value or a formula, press Enter. Optional checked challenge. */
export default function LiveSheet({ title, initial, cols, rows, widths, challenge, caption }: Props) {
  const [grid, setGrid] = useState<Grid>(initial);
  const [sel, setSel] = useState<Pos>(challenge ? parseAddr(challenge.cell) : { c: 1, r: 1 });
  const [draft, setDraft] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const editRef = useRef<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const get = useMemo(() => createEvaluator(grid), [grid]);
  const addr = toAddr(sel);

  const setEdit = (v: string | null) => {
    editRef.current = v;
    setDraft(v);
  };
  const clamp = (p: Pos): Pos => ({ c: Math.min(cols, Math.max(1, p.c)), r: Math.min(rows, Math.max(1, p.r)) });
  const refocus = () => requestAnimationFrame(() => wrapRef.current?.focus());

  function commit(move?: Pos) {
    const value = editRef.current;
    if (value === null) return;
    setEdit(null);
    setGrid((g) => {
      const next = { ...g };
      if (value === "") delete next[addr];
      else next[addr] = value;
      return next;
    });
    if (move) setSel(clamp(move));
    refocus();
  }

  function onGridKey(e: KeyboardEvent<HTMLDivElement>) {
    if (editRef.current !== null || e.ctrlKey || e.metaKey || e.altKey) return;
    const moves: Record<string, Pos> = {
      ArrowUp: { c: sel.c, r: sel.r - 1 },
      ArrowDown: { c: sel.c, r: sel.r + 1 },
      ArrowLeft: { c: sel.c - 1, r: sel.r },
      ArrowRight: { c: sel.c + 1, r: sel.r },
      Tab: { c: sel.c + 1, r: sel.r },
    };
    if (moves[e.key]) {
      e.preventDefault();
      setSel(clamp(moves[e.key]));
    } else if (e.key === "Enter" || e.key === "F2") {
      e.preventDefault();
      setEdit(grid[addr] ?? "");
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      setGrid((g) => {
        const next = { ...g };
        delete next[addr];
        return next;
      });
    } else if (e.key.length === 1) {
      e.preventDefault();
      setEdit(e.key);
    }
  }

  function onCellClick(p: Pos) {
    const same = p.c === sel.c && p.r === sel.r;
    if (same && editRef.current !== null) return; // clicking inside the cell being edited just moves the caret
    if (editRef.current !== null) commit();
    else wrapRef.current?.focus();
    if (same) setEdit(grid[toAddr(p)] ?? "");
    else setSel(p);
  }

  // challenge state
  const typed = challenge ? (grid[challenge.cell] ?? "") : "";
  const attempted = challenge ? typed !== (initial[challenge.cell] ?? "") : false;
  const value = challenge ? get(challenge.cell) : null;
  const isFormula = typed.startsWith("=");
  const correct = challenge ? matches(value as Scalar, challenge.expected) : false;
  const status = !challenge || !attempted ? "idle" : correct && isFormula ? "ok" : correct ? "literal" : "bad";

  const reset = () => {
    setGrid(initial);
    setEdit(null);
    setShowHint(false);
    setSel(challenge ? parseAddr(challenge.cell) : { c: 1, r: 1 });
  };

  const rawShown = draft !== null ? draft : (grid[addr] ?? "");

  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-[0_24px_60px_-28px_rgba(16,124,65,0.35)]">
      <div className="flex items-center gap-2 bg-brand px-4 py-2.5 text-sm font-medium text-white sm:px-5 sm:py-3">
        <span className="size-2.5 rounded-full bg-white/40" aria-hidden />
        <span className="size-2.5 rounded-full bg-white/40" aria-hidden />
        <span className="size-2.5 rounded-full bg-white/40" aria-hidden />
        <span className="ml-3 truncate">{title}</span>
        <button type="button" onClick={reset} className="ml-auto rounded-full px-3 py-1 text-xs font-medium text-white/90 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white">
          Reset
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-black/10 bg-soft px-3 py-2 font-mono text-sm">
        <span className="grid h-8 min-w-12 place-items-center rounded-md bg-white px-2 font-semibold ring-1 ring-black/10">{addr}</span>
        <span className="text-muted" aria-hidden>fx</span>
        <span className="min-w-0 flex-1 truncate text-ink" aria-label="Cell contents">{rawShown || " "}</span>
      </div>

      <div
        ref={wrapRef}
        role="grid"
        aria-label={`${title} spreadsheet. Arrow keys move, Enter edits.`}
        tabIndex={0}
        onKeyDown={onGridKey}
        className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
      >
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-8 border-b border-r border-black/10 bg-soft sm:w-10" />
              {Array.from({ length: cols }, (_, i) => (
                <th key={i} style={{ minWidth: `${(widths?.[i] ?? 6) * 0.7}rem` }} className={`border-b border-r border-black/10 py-1.5 text-center text-xs font-medium ${sel.c === i + 1 ? "bg-brand-tint text-brand" : "bg-soft text-muted"}`}>
                  {columnLabel(i + 1)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, ri) => {
              const r = ri + 1;
              return (
                <tr key={r}>
                  <th className={`border-b border-r border-black/10 text-center text-xs font-medium ${sel.r === r ? "bg-brand-tint text-brand" : "bg-soft text-muted"}`}>{r}</th>
                  {Array.from({ length: cols }, (_, ci) => {
                    const p = { c: ci + 1, r };
                    const a = toAddr(p);
                    const v = get(a);
                    const selected = p.c === sel.c && p.r === sel.r;
                    const editing = selected && draft !== null;
                    const target = challenge?.cell === a;
                    const header = r === 1;
                    return (
                      <td
                        key={a}
                        role="gridcell"
                        aria-selected={selected}
                        onClick={() => onCellClick(p)}
                        className={`relative h-10 cursor-cell border-b border-r border-black/10 px-2 font-mono sm:px-3 ${
                          typeof v === "number" ? "text-right" : "text-left"
                        } ${header ? "bg-brand-tint font-sans font-medium text-muted" : target && !selected ? "bg-[#fff4c2]" : selected ? "bg-brand-tint/60" : ""} ${
                          isError(v) ? "text-red-600" : ""
                        } ${selected ? "outline-2 -outline-offset-2 outline-brand" : ""} ${target && status === "ok" ? "win-pulse" : ""}`}
                      >
                        {editing ? (
                          <input
                            autoFocus
                            value={draft}
                            onChange={(e) => setEdit(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") { e.preventDefault(); commit({ c: p.c, r: p.r + 1 }); }
                              else if (e.key === "Tab") { e.preventDefault(); commit({ c: p.c + 1, r: p.r }); }
                              else if (e.key === "Escape") { setEdit(null); refocus(); }
                              e.stopPropagation();
                            }}
                            onBlur={() => commit()}
                            spellCheck={false}
                            autoComplete="off"
                            autoCapitalize="off"
                            aria-label={`Edit ${a}`}
                            className="absolute inset-0 w-full bg-white px-2 font-mono text-base outline-none sm:px-3"
                          />
                        ) : (
                          <span className={header ? "block whitespace-normal py-1 leading-tight" : "block truncate"}>{formatScalar(v)}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {challenge ? (
        <div className="border-t border-black/10 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Challenge</p>
          <p className="mt-1 text-base sm:text-lg">{challenge.prompt}</p>
          <div aria-live="polite" className="mt-3 min-h-6 text-sm font-medium">
            {status === "ok" && <span className="text-brand">Correct. The result is {formatScalar(value as Scalar)}.</span>}
            {status === "literal" && <span className="text-amber-700">Right value, but type a formula so it updates when the data changes.</span>}
            {status === "bad" && <span className="text-red-600">{isError(value as Scalar) ? `Excel would show ${formatScalar(value as Scalar)} here.` : `You got ${formatScalar(value as Scalar) || "an empty cell"}. Not quite, try again.`}</span>}
            {status === "idle" && <span className="text-muted">Click the yellow cell, type your formula and press Enter.</span>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {challenge.hint && (
              <button type="button" onClick={() => setShowHint((s) => !s)} className={`${btn} bg-soft hover:bg-black/5`}>
                {showHint ? "Hide hint" : "Hint"}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setGrid((g) => ({ ...g, [challenge.cell]: challenge.solution }));
                setSel(parseAddr(challenge.cell));
              }}
              className={`${btn} bg-soft hover:bg-black/5`}
            >
              Show answer
            </button>
          </div>
          {showHint && challenge.hint && <p className="mt-3 rounded-2xl bg-brand-tint p-3 text-sm">{challenge.hint}</p>}
        </div>
      ) : (
        caption && <p className="border-t border-black/10 px-4 py-3 text-sm text-muted">{caption}</p>
      )}
    </div>
  );
}
