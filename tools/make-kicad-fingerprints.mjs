// Writes tools/kicad-fingerprints.txt from an installed KiCad (CC0-1.0). Run by hand when KiCad's libraries change:
//   node tools/make-kicad-fingerprints.mjs /usr/share/kicad "9.0.9"
// Reads KiCad's symbols and 3D models; writes only short hashes and names, none of the drawings.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { stepFingerprint, symbolFingerprint } from "./rules.mjs";

/** An s-expression as nested arrays (texts without their quotes). */
export function sexpr(text) {
  const stack = [[]];
  for (const [t] of text.matchAll(/[()]|"(?:[^"\\]|\\.)*"|[^\s()"]+/g)) {
    if (t === "(") stack.push([]);
    else if (t === ")") {
      const x = stack.pop();
      stack[stack.length - 1].push(x);
    } else stack[stack.length - 1].push(t.startsWith('"') ? t.slice(1, -1).replace(/\\(.)/g, "$1") : t);
  }
  return stack[0][0];
}
const kids = (n, name) => n.filter((x) => Array.isArray(x) && x[0] === name);
const kid = (n, name) => kids(n, name)[0];
const xy = (n) => ({ x: Number(n[1]), y: Number(n[2]) });

function graphicsOf(n) {
  const out = [];
  for (const g of n) {
    if (!Array.isArray(g)) continue;
    if (g[0] === "polyline" || g[0] === "bezier") out.push({ kind: g[0], pts: kids(kid(g, "pts"), "xy").map(xy) });
    else if (g[0] === "rectangle") out.push({ kind: "rect", a: xy(kid(g, "start")), b: xy(kid(g, "end")) });
    else if (g[0] === "circle") out.push({ kind: "circle", center: xy(kid(g, "center")), radius: Number(kid(g, "radius")[1]) });
    else if (g[0] === "arc") out.push({ kind: "arc", start: xy(kid(g, "start")), mid: xy(kid(g, "mid")), end: xy(kid(g, "end")) });
  }
  return out;
}
const pinsOf = (n) => kids(n, "pin").map((p) => ({ number: kid(p, "number")[1], name: kid(p, "name")[1], at: xy(kid(p, "at")), length: Number(kid(p, "length")?.[1] ?? 0) }));

/** The drawings of each unit and style of the symbols in a .kicad_sym file's text. */
export function* kicadDrawings(text) {
  for (const s of kids(sexpr(text), "symbol")) {
    // A derived symbol ("extends") has its parent's drawing, which is read there.
    const parts = kids(s, "symbol").map((u) => ({ u: /_(\d+)_(\d+)$/.exec(u[1]).slice(1).map(Number), graphics: graphicsOf(u), pins: pinsOf(u) }));
    const units = [...new Set(parts.map((p) => p.u[0]).filter(Boolean))], styles = [...new Set(parts.map((p) => p.u[1]).filter(Boolean))];
    for (const u of units.length ? units : [1]) for (const st of styles.length ? styles : [1]) {
      const mine = parts.filter((p) => (p.u[0] === u || !p.u[0]) && (p.u[1] === st || !p.u[1]));
      yield { name: s[1], graphics: mine.flatMap((p) => p.graphics), pins: mine.flatMap((p) => p.pins) };
    }
  }
}

function main(root, version) {
  const libs = [], syms = new Map(), steps = new Map();
  for (const f of readdirSync(join(root, "symbols")).filter((f) => f.endsWith(".kicad_sym")).sort()) {
    const lib = f.slice(0, -10);
    libs.push(lib);
    for (const d of kicadDrawings(readFileSync(join(root, "symbols", f), "utf8"))) {
      const h = symbolFingerprint(d.graphics, d.pins);
      if (h && !syms.has(h)) syms.set(h, `${lib}:${d.name}`);
    }
  }
  console.log(`${libs.length} symbol libraries, ${syms.size} different drawings`);
  let files = 0;
  for (const d of readdirSync(join(root, "3dmodels")).filter((d) => d.endsWith(".3dshapes")).sort()) {
    for (const f of readdirSync(join(root, "3dmodels", d)).filter((f) => /\.(step|stp)$/i.test(f)).sort()) {
      files++;
      const h = stepFingerprint(readFileSync(join(root, "3dmodels", d, f), "utf8"));
      if (h && !steps.has(h)) steps.set(h, `${d}/${f}`.replace(/ /g, "_"));
    }
  }
  console.log(`${files} 3D models, ${steps.size} different`);
  writeFileSync(new URL("./kicad-fingerprints.txt", import.meta.url), [
    `# Short hashes of the drawings in KiCad ${version}'s symbol libraries and of its 3D models' points (tools/make-kicad-fingerprints.mjs),`,
    "# so a copy can be refused here (KiCad's libraries are CC-BY-SA 4.0). Hashes and names only, no drawings.",
    ...libs.map((l) => `lib ${l}`),
    ...[...syms].sort().map(([h, n]) => `sym ${h} ${n}`),
    ...[...steps].sort().map(([h, n]) => `step ${h} ${n}`),
    "",
  ].join("\n"));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [root, version] = process.argv.slice(2);
  if (!root || !version) throw new Error("usage: make-kicad-fingerprints.mjs <kicad share folder> <version>");
  main(root, version);
}
