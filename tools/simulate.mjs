// Runs a part's own simulations and compares them with the datasheet points (CC0-1.0). Only for models tools/rules.mjs has
// passed: it is what keeps commands and other files out of the text ngspice reads.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TIMEOUT_MS = 60_000; // as Qixi's own check of a model

const SI = { f: 1e-15, p: 1e-12, n: 1e-9, u: 1e-6, µ: 1e-6, m: 1e-3, k: 1e3, meg: 1e6, g: 1e9, t: 1e12 };
function number(v) {
  if (typeof v === "number") return v;
  const m = /^\s*([-+]?\d*\.?\d+(?:e[-+]?\d+)?)\s*(meg|[fpnuµmkgt])?/i.exec(String(v));
  return m ? Number(m[1]) * (m[2] ? SI[m[2].toLowerCase()] : 1) : NaN;
}

/** ngspice's text raw file (one plot): the sweep and the measured vector, magnitudes for complex ones. */
export function parseRaw(text) {
  const names = [...(/\nVariables:\n([\s\S]*?)\nValues:/.exec(text)?.[1] ?? "").matchAll(/^\s*\d+\s+(\S+)/gm)].map((m) => m[1].toLowerCase());
  const values = text.split("\nValues:\n")[1]?.trim().split(/\s+/) ?? [];
  const k = names.findIndex((n) => n === "zm" || n === "i(zm)" || n === "v(zm)");
  if (k < 0) return undefined;
  const rows = [];
  for (let i = 0; i + names.length < values.length; i += names.length + 1) rows.push(values.slice(i + 1, i + 1 + names.length));
  const mag = (s) => {
    const [re, im] = s.split(",").map(Number);
    return im ? Math.hypot(re, im) : re;
  };
  const y = rows.map((r) => mag(r[k]));
  return { x: k === 0 ? y.map((_, i) => i) : rows.map((r) => Number(r[0].split(",")[0])), y };
}

function interpolate(xs, y, x) {
  if (xs.length === 1) return y[0];
  for (let i = 1; i < xs.length; i++) {
    const a = xs[i - 1], b = xs[i];
    if ((x >= a && x <= b) || (x <= a && x >= b)) return a === b ? y[i] : y[i - 1] + ((y[i] - y[i - 1]) * (x - a)) / (b - a);
  }
  return undefined;
}

/** x of the extreme at i, refined with a parabola through its neighbours (a sweep's steps are coarser than a peak). */
function peak(xs, y, i) {
  if (i <= 0 || i >= y.length - 1) return xs[i];
  const [a, b, c] = [xs[i - 1], xs[i], xs[i + 1]], [p, q, r] = [y[i - 1], y[i], y[i + 1]];
  const top = (b - a) ** 2 * (q - r) - (b - c) ** 2 * (q - p), low = (b - a) * (q - r) - (b - c) * (q - p);
  const x = low ? b - top / (2 * low) : b;
  return x >= Math.min(a, c) && x <= Math.max(a, c) ? x : b;
}

function measure(m, xs, y, x) {
  if (!y.length) return undefined;
  const max = y.indexOf(Math.max(...y)), min = y.indexOf(Math.min(...y));
  if (m.kind === "at") return x === undefined ? y[y.length - 1] : interpolate(xs, y, x);
  if (m.kind === "max") return y[max];
  if (m.kind === "min") return y[min];
  if (m.kind === "x_at_max") return peak(xs, y, max);
  if (m.kind === "x_at_min") return peak(xs, y, min);
  for (let i = 1; i < y.length; i++) {
    const a = y[i - 1] - m.level, b = y[i] - m.level;
    if (a === 0) return xs[i - 1];
    if (a * b < 0) return xs[i - 1] + ((xs[i] - xs[i - 1]) * a) / (a - b);
  }
  return undefined;
}

/** One check's points against a result, by the rule Qixi uses (5 % when a typical value names no tolerance). */
export function judge(check, result) {
  const points = check.points.map((p) => {
    const got = result && measure(check.measure, result.x, result.y, p.x === undefined ? undefined : number(p.x));
    const allowed = Math.max((p.rel ?? (p.abs === undefined && !p.bound ? 0.05 : 0)) * Math.abs(p.expect), p.abs ?? 0);
    const error = got === undefined || !Number.isFinite(got) ? undefined : got - p.expect;
    const pass = error !== undefined && (p.bound === "max" ? error <= allowed : p.bound === "min" ? error >= -allowed : Math.abs(error) <= allowed);
    // On its limit to within a millionth (chosen: far below any datasheet's digits): another ngspice may round it across.
    const over = p.bound === "max" ? error - allowed : p.bound === "min" ? -error - allowed : Math.abs(error) - allowed;
    return { ...p, got, pass, edge: error !== undefined && Math.abs(over) <= 1e-6 * Math.abs(p.expect) };
  });
  const pass = points.every((p) => p.pass);
  return { id: check.id, quantity: check.quantity, unit: check.unit, pass, edge: points.some((p) => p.edge) && points.every((p) => p.pass || p.edge), points };
}

/** The ngspice to use: $NGSPICE, else the one on the PATH; undefined when there is none. */
export function findNgspice() {
  const bin = process.env.NGSPICE || "ngspice";
  const r = spawnSync(bin, ["--version"], { encoding: "utf8" });
  if (r.error || r.status !== 0) return undefined;
  return { bin, version: /ngspice-[\w.]+/.exec(r.stdout)?.[0] ?? "ngspice" };
}

/** Run every check of a model that passed the rules. */
export function simulate(ngspice, model) {
  const { doc, text } = model;
  return doc.checks.map((c) => {
    const dir = mkdtempSync(join(tmpdir(), "qixi-check-"));
    try {
      const deck = [
        `check ${c.id}`, text.trim(), c.bench.replaceAll("{model}", doc.name),
        ".control", "set filetype=ascii", "set noaskquit", c.analysis, `let zm = ${c.measure.vector}`, "write out.raw zm", "quit", ".endc", ".end", "",
      ].join("\n");
      writeFileSync(join(dir, "deck.cir"), deck);
      // Nothing of the caller's environment but what ngspice needs to start.
      const env = Object.fromEntries(["PATH", "SPICE_LIB_DIR", "SPICE_SCRIPTS", "LD_LIBRARY_PATH", "SYSTEMROOT"].filter((k) => process.env[k]).map((k) => [k, process.env[k]]));
      const r = spawnSync(ngspice.bin, ["-b", "deck.cir"], { cwd: dir, env: { ...env, HOME: dir }, timeout: TIMEOUT_MS, killSignal: "SIGKILL", encoding: "utf8", maxBuffer: 16 << 20 });
      const raw = join(dir, "out.raw");
      const result = existsSync(raw) ? parseRaw(readFileSync(raw, "utf8")) : undefined;
      const said = r.error?.code === "ETIMEDOUT" ? `stopped after ${TIMEOUT_MS / 1000} s` : `${r.stdout}\n${r.stderr}`.split("\n").filter((l) => /error|fatal|singular|not found|unknown|failed/i.test(l)).slice(0, 3).join("; ");
      return { ...judge(c, result), ...(result ? {} : { error: said || "ngspice gave no result" }) };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
