// A small spreadsheet formula engine for the interactive demos and lessons.
// Supports cell references, ranges, + - * / ^ & % and comparisons, and the functions taught on this site.
// No eval(): formulas are tokenised and parsed here.

export type ErrorValue = { error: "#DIV/0!" | "#NAME?" | "#REF!" | "#VALUE!" | "#N/A" };
export type Scalar = number | string | boolean | null | ErrorValue;
type Range = { rows: Scalar[][] };
type Val = Scalar | Range;
export type Grid = Record<string, string>;

const E = (error: ErrorValue["error"]): ErrorValue => ({ error });
export const isError = (v: unknown): v is ErrorValue => typeof v === "object" && v !== null && "error" in v;
const isRange = (v: unknown): v is Range => typeof v === "object" && v !== null && "rows" in v;

/* ---------- addresses ---------- */
const colToNum = (c: string) => [...c].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
const numToCol = (n: number) => {
  let s = "";
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
const splitRef = (ref: string) => {
  const m = /^([A-Z]+)(\d+)$/.exec(ref.replace(/\$/g, "").toUpperCase());
  return m ? { col: colToNum(m[1]), row: Number(m[2]) } : null;
};

/* ---------- coercion ---------- */
function toNum(v: Val): number | ErrorValue {
  if (isError(v)) return v;
  if (isRange(v)) return E("#VALUE!");
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === null) return 0;
  const n = Number(v.trim());
  return v.trim() !== "" && Number.isFinite(n) ? n : E("#VALUE!");
}

export function formatScalar(v: Scalar): string {
  if (v === null) return "";
  if (isError(v)) return v.error;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") {
    if (!Number.isFinite(v)) return "#NUM!";
    const r = Number(v.toPrecision(12));
    return Number.isInteger(r) ? r.toLocaleString("en-US") : r.toLocaleString("en-US", { maximumFractionDigits: 6 });
  }
  return v;
}

const toStr = (v: Val): string | ErrorValue => {
  if (isError(v)) return v;
  if (isRange(v)) return E("#VALUE!");
  if (typeof v === "number") return String(Number(v.toPrecision(12)));
  return v === null ? "" : typeof v === "boolean" ? (v ? "TRUE" : "FALSE") : v;
};

const toBool = (v: Val): boolean | ErrorValue => {
  if (isError(v)) return v;
  if (isRange(v)) return E("#VALUE!");
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v !== 0;
  if (typeof v === "string") {
    const s = v.toUpperCase();
    return s === "TRUE" ? true : s === "FALSE" ? false : E("#VALUE!");
  }
  return false;
};

/* ---------- comparison and criteria ---------- */
const rank = (v: Scalar) => (typeof v === "number" || v === null ? 0 : typeof v === "string" ? 1 : 2);

function compare(a: Scalar, b: Scalar): number {
  if (rank(a) !== rank(b)) return rank(a) - rank(b);
  if (typeof a === "string" && typeof b === "string") return a.toLowerCase().localeCompare(b.toLowerCase());
  return Number(a ?? 0) - Number(b ?? 0);
}

function matcher(crit: Val): (c: Scalar) => boolean {
  if (isRange(crit) || isError(crit)) return () => false;
  let op = "=";
  let target: Scalar = crit;
  if (typeof crit === "string") {
    const m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(crit);
    op = m?.[1] ?? "=";
    const rest = m?.[2] ?? "";
    target = rest.trim() !== "" && Number.isFinite(Number(rest)) ? Number(rest) : rest;
  }
  return (cell) => {
    if (typeof target === "string" && /[*?]/.test(target) && (op === "=" || op === "<>")) {
      const re = new RegExp(`^${target.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".")}$`, "i");
      const hit = typeof cell === "string" && re.test(cell);
      return op === "=" ? hit : !hit;
    }
    if (typeof target === "number" && typeof cell !== "number") return op === "<>";
    if (typeof target === "string" && typeof cell !== "string") return op === "<>" ? true : op === "=" && target === "" && cell === null;
    const d = compare(cell, target);
    switch (op) {
      case "<": return d < 0;
      case ">": return d > 0;
      case "<=": return d <= 0;
      case ">=": return d >= 0;
      case "<>": return d !== 0;
      default: return d === 0;
    }
  };
}

/* ---------- functions ---------- */
function numbers(args: Val[]): number[] | ErrorValue {
  const out: number[] = [];
  for (const a of args) {
    if (isRange(a)) {
      for (const row of a.rows) for (const c of row) {
        if (isError(c)) return c;
        if (typeof c === "number") out.push(c);
      }
    } else {
      const n = toNum(a);
      if (isError(n)) return n;
      out.push(n);
    }
  }
  return out;
}

const flat = (r: Val) => (isRange(r) ? r.rows.flat() : [r as Scalar]);

function roundHalfAway(x: number, digits: number) {
  const f = 10 ** digits;
  return (Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9)) / f;
}

type Fn = (args: Val[]) => Val;
const FUNCTIONS: Record<string, Fn> = {
  SUM: (a) => { const n = numbers(a); return isError(n) ? n : n.reduce((x, y) => x + y, 0); },
  AVERAGE: (a) => { const n = numbers(a); return isError(n) ? n : n.length ? n.reduce((x, y) => x + y, 0) / n.length : E("#DIV/0!"); },
  MIN: (a) => { const n = numbers(a); return isError(n) ? n : n.length ? Math.min(...n) : 0; },
  MAX: (a) => { const n = numbers(a); return isError(n) ? n : n.length ? Math.max(...n) : 0; },
  COUNT: (a) => { const n = numbers(a.map((x) => (isRange(x) ? x : typeof x === "number" ? x : null))); return isError(n) ? n : n.length; },
  COUNTA: (a) => a.flatMap(flat).filter((c) => c !== null && c !== "").length,
  ROUND: ([x, d]) => { const n = toNum(x); const k = toNum(d ?? 0); return isError(n) ? n : isError(k) ? k : roundHalfAway(n, k); },
  IF: ([c, a, b]) => { const t = toBool(c); return isError(t) ? t : t ? (a ?? true) : (b ?? false); },
  AND: (a) => { for (const v of a.flatMap(flat)) { const t = toBool(v); if (isError(t)) return t; if (!t) return false; } return true; },
  OR: (a) => { for (const v of a.flatMap(flat)) { const t = toBool(v); if (isError(t)) return t; if (t) return true; } return false; },
  NOT: ([v]) => { const t = toBool(v); return isError(t) ? t : !t; },
  IFERROR: ([v, alt]) => (isError(v) ? (alt ?? null) : v),
  COUNTIF: ([r, crit]) => { const m = matcher(crit); return isRange(r) ? r.rows.flat().filter(m).length : E("#VALUE!"); },
  SUMIF: ([r, crit, s]) => {
    if (!isRange(r)) return E("#VALUE!");
    const m = matcher(crit);
    const sums = isRange(s) ? s.rows.flat() : r.rows.flat();
    return r.rows.flat().reduce<number>((t, c, i) => (m(c) && typeof sums[i] === "number" ? t + sums[i] : t), 0);
  },
  VLOOKUP: ([key, table, col, approx]) => {
    if (!isRange(table) || isRange(key)) return E("#VALUE!");
    const idx = toNum(col);
    if (isError(idx)) return idx;
    if (idx < 1 || idx > (table.rows[0]?.length ?? 0)) return E("#REF!");
    const exact = approx !== undefined && toBool(approx) === false;
    let hit = -1;
    table.rows.forEach((row, i) => {
      const d = compare(row[0], key);
      if (exact ? d === 0 && hit < 0 : d <= 0) hit = i;
    });
    return hit < 0 ? E("#N/A") : table.rows[hit][idx - 1];
  },
  TRIM: ([v]) => { const s = toStr(v); return isError(s) ? s : s.replace(/ +/g, " ").trim(); },
  UPPER: ([v]) => { const s = toStr(v); return isError(s) ? s : s.toUpperCase(); },
  LOWER: ([v]) => { const s = toStr(v); return isError(s) ? s : s.toLowerCase(); },
  PROPER: ([v]) => { const s = toStr(v); return isError(s) ? s : s.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (_, p, c) => p + c.toUpperCase()); },
  LEN: ([v]) => { const s = toStr(v); return isError(s) ? s : s.length; },
  LEFT: ([v, n]) => { const s = toStr(v); const k = toNum(n ?? 1); return isError(s) ? s : isError(k) ? k : s.slice(0, k); },
  RIGHT: ([v, n]) => { const s = toStr(v); const k = toNum(n ?? 1); return isError(s) ? s : isError(k) ? k : k === 0 ? "" : s.slice(-k); },
};

/* ---------- tokeniser ---------- */
type Tok = { t: "num" | "str" | "ref" | "id" | "op" | "(" | ")" | "," | ":" | "end"; v: string };

function tokenize(src: string): Tok[] | null {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const rest = src.slice(i);
    let m: RegExpExecArray | null;
    if (/^\s/.test(rest)) { i++; continue; }
    if ((m = /^\d+(\.\d+)?/.exec(rest))) out.push({ t: "num", v: m[0] });
    else if ((m = /^"(?:[^"]|"")*"/.exec(rest))) out.push({ t: "str", v: m[0].slice(1, -1).replace(/""/g, '"') });
    else if ((m = /^\$?[A-Za-z]{1,3}\$?\d+(?![A-Za-z0-9_(])/.exec(rest))) out.push({ t: "ref", v: m[0] });
    else if ((m = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(rest))) out.push({ t: "id", v: m[0].toUpperCase() });
    else if ((m = /^(<=|>=|<>|[-+*/^&=<>%])/.exec(rest))) out.push({ t: "op", v: m[0] });
    else if ((m = /^[(),:]/.exec(rest))) out.push({ t: m[0] as Tok["t"], v: m[0] });
    else return null;
    i += m[0].length;
  }
  out.push({ t: "end", v: "" });
  return out;
}

/* ---------- parser + evaluator ---------- */
type Cells = { cell: (addr: string) => Scalar; range: (a: string, b: string) => Range | ErrorValue };

class Parser {
  private pos = 0;
  private toks: Tok[];
  private cells: Cells;
  constructor(toks: Tok[], cells: Cells) {
    this.toks = toks;
    this.cells = cells;
  }
  private peek = () => this.toks[this.pos];
  private next = () => this.toks[this.pos++];
  private isOp = (...ops: string[]) => this.peek().t === "op" && ops.includes(this.peek().v);

  parse(): Val {
    const v = this.comparison();
    if (this.peek().t !== "end") throw new SyntaxError("unexpected token");
    return v;
  }

  private binary(l: Val, r: Val, op: string): Val {
    if (isError(l)) return l;
    if (isError(r)) return r;
    if (op === "&") {
      const a = toStr(l), b = toStr(r);
      return isError(a) ? a : isError(b) ? b : a + b;
    }
    if (["=", "<>", "<", ">", "<=", ">="].includes(op)) {
      if (isRange(l) || isRange(r)) return E("#VALUE!");
      const d = compare(l, r);
      return op === "=" ? d === 0 : op === "<>" ? d !== 0 : op === "<" ? d < 0 : op === ">" ? d > 0 : op === "<=" ? d <= 0 : d >= 0;
    }
    const a = toNum(l), b = toNum(r);
    if (isError(a)) return a;
    if (isError(b)) return b;
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "^") return a ** b;
    return b === 0 ? E("#DIV/0!") : a / b;
  }

  private comparison(): Val {
    let l = this.concat();
    while (this.isOp("=", "<>", "<", ">", "<=", ">=")) {
      const op = this.next().v;
      l = this.binary(l, this.concat(), op);
    }
    return l;
  }
  private concat(): Val {
    let l = this.additive();
    while (this.isOp("&")) l = this.binary(l, (this.next(), this.additive()), "&");
    return l;
  }
  private additive(): Val {
    let l = this.term();
    while (this.isOp("+", "-")) { const op = this.next().v; l = this.binary(l, this.term(), op); }
    return l;
  }
  private term(): Val {
    let l = this.power();
    while (this.isOp("*", "/")) { const op = this.next().v; l = this.binary(l, this.power(), op); }
    return l;
  }
  private power(): Val {
    let l = this.unary();
    while (this.isOp("^")) { this.next(); l = this.binary(l, this.unary(), "^"); }
    return l;
  }
  private unary(): Val {
    if (this.isOp("-")) { this.next(); const n = toNum(this.unary()); return isError(n) ? n : -n; }
    if (this.isOp("+")) { this.next(); return this.unary(); }
    let v = this.primary();
    while (this.isOp("%")) { this.next(); const n = toNum(v); v = isError(n) ? n : n / 100; }
    return v;
  }

  private primary(): Val {
    const tok = this.next();
    switch (tok.t) {
      case "num": return Number(tok.v);
      case "str": return tok.v;
      case "(": { const v = this.comparison(); if (this.next().t !== ")") throw new SyntaxError("missing )"); return v; }
      case "ref": {
        if (this.peek().t === ":") {
          this.next();
          const end = this.next();
          if (end.t !== "ref") throw new SyntaxError("bad range");
          return this.cells.range(tok.v, end.v);
        }
        return this.cells.cell(tok.v);
      }
      case "id": {
        if (this.peek().t !== "(") return tok.v === "TRUE" ? true : tok.v === "FALSE" ? false : E("#NAME?");
        this.next();
        const args: Val[] = [];
        if (this.peek().t !== ")") {
          do { args.push(this.comparison()); } while (this.peek().t === "," && this.next());
        }
        if (this.next().t !== ")") throw new SyntaxError("missing )");
        const fn = FUNCTIONS[tok.v];
        if (!fn) return E("#NAME?");
        if (tok.v !== "IFERROR") for (const a of args) if (isError(a)) return a;
        return fn(args);
      }
      default: throw new SyntaxError("unexpected token");
    }
  }
}

/** Build an evaluator for a grid of raw cell inputs, e.g. { A1: "Region", B2: "=SUM(B3:B9)" }. */
export function createEvaluator(grid: Grid): (addr: string) => Scalar {
  const cache = new Map<string, Scalar>();
  const stack = new Set<string>();

  const cells: Cells = {
    cell: (ref) => cell(ref.replace(/\$/g, "").toUpperCase()),
    range: (a, b) => {
      const p = splitRef(a), q = splitRef(b);
      if (!p || !q) return E("#REF!");
      const rows: Scalar[][] = [];
      for (let r = Math.min(p.row, q.row); r <= Math.max(p.row, q.row); r++) {
        const row: Scalar[] = [];
        for (let c = Math.min(p.col, q.col); c <= Math.max(p.col, q.col); c++) row.push(cell(`${numToCol(c)}${r}`));
        rows.push(row);
      }
      return { rows };
    },
  };

  function cell(addr: string): Scalar {
    if (cache.has(addr)) return cache.get(addr)!;
    const raw = grid[addr];
    let value: Scalar;
    if (raw === undefined || raw === "") value = null;
    else if (raw.startsWith("=")) {
      if (stack.has(addr)) return E("#REF!");
      stack.add(addr);
      try {
        const toks = tokenize(raw.slice(1));
        const out = toks ? new Parser(toks, cells).parse() : E("#VALUE!");
        value = isRange(out) ? E("#VALUE!") : out;
      } catch {
        value = E("#VALUE!");
      }
      stack.delete(addr);
    } else if (/^-?\d+(\.\d+)?%$/.test(raw.trim())) value = Number(raw.trim().slice(0, -1)) / 100;
    else if (raw.trim() !== "" && Number.isFinite(Number(raw))) value = Number(raw);
    else value = raw;
    cache.set(addr, value);
    return value;
  }

  return cell;
}

export const columnLabel = numToCol;
