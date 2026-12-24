"use client";

import { useState } from "react";
import { SITE_URL, YOUTUBE_SUBSCRIBE } from "@/lib/site";

type Challenge = { q: string; hint: string; answers: string[] };

const CHALLENGES: Challenge[] = [
  { q: "Add the values in cells A1 to A10.", hint: "Use SUM with a range.", answers: ["=SUM(A1:A10)"] },
  { q: "Find the average of B2:B20.", hint: "AVERAGE does it.", answers: ["=AVERAGE(B2:B20)"] },
  { q: "Look up the value in A2 inside D:E and return column 2, exact match.", hint: "VLOOKUP(value, table, col, FALSE)", answers: ["=VLOOKUP(A2,D:E,2,FALSE)", "=XLOOKUP(A2,D:D,E:E)"] },
  { q: 'Show "Pass" if C2 is 40 or more, otherwise "Fail".', hint: "IF(test, yes, no)", answers: ['=IF(C2>=40,"Pass","Fail")'] },
  { q: "Count the cells in A1:A50 that are greater than 100.", hint: 'COUNTIF with ">100"', answers: ['=COUNTIF(A1:A50,">100")'] },
];

const norm = (s: string) => s.replace(/\s+/g, "").toUpperCase();

const press = "transition-transform duration-100 active:scale-[0.97]";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const primaryBtn = `rounded-full bg-brand px-6 py-2.5 font-medium text-white hover:bg-brand-dark ${press} ${ring}`;

export default function Playground() {
  const [i, setI] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<"idle" | "ok" | "bad">("idle");
  const [score, setScore] = useState(0);
  const [shared, setShared] = useState(false);
  const done = i >= CHALLENGES.length;
  const c = CHALLENGES[Math.min(i, CHALLENGES.length - 1)];

  function check(e: React.FormEvent) {
    e.preventDefault();
    const ok = c.answers.some((a) => norm(a) === norm(input));
    setResult(ok ? "ok" : "bad");
    if (ok) setScore((s) => s + 1);
  }

  function next() {
    setI((n) => n + 1);
    setInput("");
    setResult("idle");
  }

  function restart() {
    setI(0);
    setScore(0);
    setInput("");
    setResult("idle");
    setShared(false);
  }

  async function share() {
    const text = `I scored ${score}/${CHALLENGES.length} on the EasyExcelClass Excel formula challenge. Can you beat me?`;
    try {
      if (navigator.share) await navigator.share({ text, url: SITE_URL });
      else {
        await navigator.clipboard.writeText(`${text} ${SITE_URL}`);
        setShared(true);
      }
    } catch {
      // user dismissed the share sheet — nothing to do
    }
  }

  return (
    <div className="rounded-3xl bg-white shadow-[0_8px_40px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
      <div className="flex items-center justify-between px-6 pt-5 text-sm">
        <span className="font-medium text-brand">Formula challenge</span>
        <span className="text-muted">{done ? CHALLENGES.length : i + 1} of {CHALLENGES.length} · Score {score}</span>
      </div>
      {done ? (
        <div className="space-y-5 p-8 text-center">
          <p className="display text-4xl">{score} / {CHALLENGES.length}</p>
          <p className="text-muted">
            {score === CHALLENGES.length ? "Perfect score!" : "Nice work. Our lessons will take you the rest of the way."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={YOUTUBE_SUBSCRIBE} target="_blank" rel="noopener" className={primaryBtn}>Watch the lessons</a>
            <button type="button" onClick={share} className={`rounded-full bg-soft px-6 py-2.5 font-medium hover:bg-black/5 ${press} ${ring}`}>
              {shared ? "Link copied" : "Challenge a friend"}
            </button>
            <button type="button" onClick={restart} className={`rounded-full px-6 py-2.5 font-medium text-muted hover:bg-black/5 ${press} ${ring}`}>
              Try again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={check} className="space-y-4 p-6">
          <p className="text-xl font-medium leading-snug tracking-tight">{c.q}</p>
          <label htmlFor="formula" className="sr-only">Your formula</label>
          <input
            id="formula"
            value={input}
            onChange={(e) => { setInput(e.target.value); setResult("idle"); }}
            placeholder="=..."
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-2xl bg-soft px-4 py-3.5 font-mono text-base outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-brand"
          />
          <p className="text-sm text-muted">Hint: {c.hint}</p>
          <div aria-live="polite" className="min-h-6 text-sm font-medium">
            {result === "ok" && <span className="text-brand">Correct!</span>}
            {result === "bad" && <span className="text-red-600">Not quite. Try again.</span>}
          </div>
          <div className="flex gap-3">
            {result === "ok" ? (
              <button type="button" onClick={next} className={primaryBtn}>Next question</button>
            ) : (
              <>
                <button type="submit" className={primaryBtn}>Check</button>
                <button type="button" onClick={next} className={`rounded-full px-6 py-2.5 font-medium text-muted hover:bg-black/5 ${press} ${ring}`}>Skip</button>
              </>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
