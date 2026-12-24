// The checker's own tests: the three first parts pass, every planted bad sample is refused (CC0-1.0).
//   node --test tools/test.mjs          (simulations need ngspice; $NGSPICE names one)
import assert from "node:assert/strict";
import { chmodSync, cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { BAD_SAMPLES } from "./bad-samples.mjs";
import { agrees, checkFolder, plain, readFolder } from "./check.mjs";
import { kicadDrawings } from "./make-kicad-fingerprints.mjs";
import { checkLibrary, frontMatter, LIMITS, modelHash, readFingerprints, spiceProblem, stepFingerprint, symbolDrawings, symbolFingerprint } from "./rules.mjs";
import { findNgspice, judge, parseRaw } from "./simulate.mjs";

const parts = fileURLToPath(new URL("../parts", import.meta.url));
const kicad = readFingerprints(readFileSync(new URL("./kicad-fingerprints.txt", import.meta.url), "utf8"));
const good = readFolder(parts);
// The bad samples all change one part, so they are tried on a library of just that part (the others are the slow, big ones).
const one = good.filter((e) => e.path === "README.md" || e.path.startsWith("GL55-GL56"));
const show = (r) => r.problems.map((p) => `${p.rule} ${p.path}: ${p.message}`).join("\n");

function inTemp(fn) {
  const dir = mkdtempSync(join(tmpdir(), "qixi-library-test-"));
  try {
    cpSync(parts, dir, { recursive: true });
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("the library's parts pass", () => assert.equal(show(checkLibrary(good, { kicad })), ""));

for (const [name, rule, change] of BAD_SAMPLES) {
  test(`refused: ${name}`, () => {
    const r = checkLibrary(change(one), { kicad });
    assert.ok(r.problems.some((p) => p.rule === rule), `expected ${rule}, got:\n${show(r) || "(nothing)"}`);
  });
}

test("real links and programs on disk are seen", { skip: process.platform === "win32" }, () => inTemp((dir) => {
  symlinkSync("/etc/passwd", join(dir, "GL55-GL56/views/datasheet/data/x.csv"));
  chmodSync(join(dir, "GL55-GL56/README.md"), 0o755);
  const rules = checkFolder(dir, { simulation: false }).problems.map((p) => p.rule);
  assert.ok(rules.includes("link") && rules.includes("program"));
}));

test("a drawing is known again when moved, turned, mirrored or split", () => {
  const at = (x, y) => ({ x, y });
  const lines = (...p) => ({ kind: "polyline", pts: p.map(([x, y]) => at(x, y)) });
  const a = [lines([0, 0], [4, 0], [4, 3]), { kind: "arc", start: at(0, 0), mid: at(1, 1), end: at(2, 0) }, { kind: "circle", center: at(5, 5), radius: 1 }];
  const h = symbolFingerprint(a, []);
  const moved = [lines([10, 7], [12, 7]), lines([14, 7], [12, 7]), lines([14, 10], [14, 7]), { kind: "arc", start: at(12, 7), mid: at(11, 8), end: at(10, 7) }, { kind: "circle", center: at(15, 12), radius: 1 }];
  assert.equal(symbolFingerprint(moved, []), h);
  const turn = (p) => at(-p.y, p.x);
  assert.equal(symbolFingerprint([{ kind: "polyline", pts: a[0].pts.map(turn) }, { kind: "arc", start: turn(a[1].start), mid: turn(a[1].mid), end: turn(a[1].end) }, { kind: "circle", center: turn(a[2].center), radius: 1 }], []), h);
  assert.notEqual(symbolFingerprint([lines([0, 0], [4, 0], [4, 3.2]), a[1], a[2]], []), h);
  // A plain box counts with its pins, so an ordinary chip symbol isn't taken for KiCad's.
  const box = [{ kind: "rect", a: at(0, 0), b: at(10, 10) }], pin = (name) => [{ number: "1", name, at: at(-2, 5), length: 2 }];
  assert.notEqual(symbolFingerprint(box, pin("IN")), symbolFingerprint(box, pin("OUT")));
  assert.equal(symbolFingerprint(box, []), undefined);
});

test("a copied drawing and a copied 3D model are refused whatever they are called", () => {
  // KiCad's own drawings aren't kept here, so this library's stand in for them.
  const symbol = JSON.parse(readFileSync(join(parts, "GL55-GL56/views/symbol/symbol.json"), "utf8"));
  const [d] = symbolDrawings(symbol), step = readFileSync(join(parts, "GL55-GL56/views/3d/imported/GL55-GL56-3d.step"), "utf8");
  const fake = { libraries: new Set(), symbols: new Map([[symbolFingerprint(d.graphics, d.pins), "Device:Something"]]), models: new Map([[stepFingerprint(step), "X.3dshapes/x.step"]]) };
  const rules = checkLibrary(one, { kicad: fake }).problems.map((p) => p.rule).sort();
  assert.deepEqual(rules, ["kicad-model", "kicad-symbol"]);
});

test("KiCad's own symbols and 3D models are found (needs KiCad installed)", { skip: !existsSync("/usr/share/kicad/symbols/Device.kicad_sym") }, () => {
  for (const d of kicadDrawings(readFileSync("/usr/share/kicad/symbols/Device.kicad_sym", "utf8"))) {
    const h = symbolFingerprint(d.graphics, d.pins);
    if (h) assert.ok(kicad.symbols.has(h), d.name);
  }
  const f = "/usr/share/kicad/3dmodels/OptoDevice.3dshapes/R_LDR_D6.4mm_P3.4mm_Vertical.step";
  if (!existsSync(f)) return;
  const stripped = readFileSync(f, "utf8").replace(/HEADER;[\s\S]*?ENDSEC;/, "HEADER;\nENDSEC;");
  const change = one.map((e) => (e.path.endsWith("GL55-GL56-3d.step") ? { ...e, size: stripped.length, read: () => new TextEncoder().encode(stripped) } : e));
  assert.ok(checkLibrary(change, { kicad }).problems.some((p) => p.rule === "kicad-model"));
});

test("ordinary SPICE is fine", () => {
  assert.equal(spiceProblem([
    "* a comment # with a hash", ".subckt X a b params: r=1k", ".param k={r*2}", "R1 a b {k} ; a note", "B1 a 0 V={if(V(b)>1,2,3)}", "D1 a b DM", ".model DM D(IS=1n", "+ N=1.5)",
    "A1 [a] [d] adc", ".model adc adc_bridge(in_low=1 in_high=2)", "A2 [d] y lut", '.model lut d_lut(table_values="01")', "S1 a b c 0 SW1", ".model SW1 SW(VT=1)", ".ends",
  ].join("\n")), undefined);
});

test("front matter: what Qixi writes, and nothing cleverer", () => {
  const { fm, body } = frontMatter('---\na: x\nb: []\nl:\n  - k: 1\n    m: "q: \\"r\\""\n  - z\nn:\n  o:\n    - 2\n---\nhello\n');
  assert.deepEqual(JSON.parse(JSON.stringify(fm)), { a: "x", b: [], l: [{ k: 1, m: 'q: "r"' }, "z"], n: { o: [2] } });
  assert.equal(body, "hello\n");
  for (const y of ["a: *x", "a: !!js x", "a: |", "a: {b: 1}", "a: 1\na: 2", "a: x # y", "__proto__: 1", "a:\n\tb: 1"]) assert.throws(() => frontMatter(`---\n${y}\n---\n`), y);
});

test("a check is judged as Qixi does", () => {
  const raw = "Title: x\nVariables:\n\t0\ttime\ttime\n\t1\tzm\tvoltage\nValues:\n 0\t0\n\t0\n 1\t1\n\t2\n 2\t2\n\t4\n";
  assert.deepEqual(parseRaw(raw), { x: [0, 1, 2], y: [0, 2, 4] });
  const run = (measure, point, y = [0, 2, 4]) => judge({ id: "a", measure, points: [point] }, { x: [0, 1, 2], y }).points[0];
  assert.equal(run({ kind: "at" }, { x: "1.5", expect: 3 }).pass, true);
  assert.equal(run({ kind: "at" }, { x: 1, expect: 2.2 }).pass, false);
  assert.equal(run({ kind: "at" }, { x: 1, expect: 2, bound: "max" }).pass, true);
  assert.equal(run({ kind: "at" }, { x: 5, expect: 2 }).pass, false);
  assert.equal(run({ kind: "x_at_level", level: 3 }, { expect: 1.5 }).got, 1.5);
  assert.equal(run({ kind: "x_at_max" }, { expect: 1 }, [0, 1, 0]).got, 1);
  // On its limit but for the last digits: says so, since another ngspice may round the other way.
  assert.equal(run({ kind: "at" }, { x: 1, expect: 2.0000000001, bound: "min" }).edge, true);
  assert.equal(run({ kind: "at" }, { x: 1, expect: 2.01, bound: "min" }).edge, false);
  const parabola = (x) => -((x - 1.2) ** 2);
  assert.ok(Math.abs(run({ kind: "x_at_max" }, { expect: 1.2 }, [0, 1, 2].map(parabola)).got - 1.2) < 1e-9);
});

test("megabytes of one letter don't hang the check", () => {
  // Each took minutes to hours at its size limit before: a pattern began again at every character.
  const page = (body) => [{ path: "README.md", type: "file", size: 0, read: () => new TextEncoder().encode(`---\nname: shared\n---\n${body}`) }];
  const t0 = Date.now();
  for (const body of ["a".repeat(LIMITS.records), "<a".repeat(LIMITS.small / 2), "](".repeat(LIMITS.small / 2), "[a](https://a/".repeat(LIMITS.small / 14), "BEGIN ".repeat(LIMITS.records / 6)]) checkLibrary(page(body));
  assert.ok(Date.now() - t0 < 20_000, `${Date.now() - t0} ms`); // about 0.2 s here; far below the old times, far above a busy computer's
});

test("a contributor's text can't be a command to GitHub's runner", () => {
  for (const t of ["::stop-commands::x", "a ##[add-path]x", "a\n::error::x"]) assert.doesNotMatch(plain(t), /::|##\[|\n/);
});

const ngspice = findNgspice();
test("simulations: recorded results hold, and better or worse ones are refused", { skip: ngspice ? false : "ngspice isn't installed" }, () => inTemp((dir) => {
  const good = checkFolder(dir, { ngspice });
  assert.equal(show(good), "");
  const path = join(dir, "ZHO-0420S-05A4.5/views/models/fitted/entry.json"), lib = join(dir, "ZHO-0420S-05A4.5/views/models/fitted/fitted.lib");
  // A changed model whose results were kept and whose hash was made to fit: only running it shows it.
  const text = readFileSync(lib, "utf8").replace("{4.5*", "{9*"), doc = JSON.parse(readFileSync(path, "utf8"));
  doc.validation.modelHash = modelHash(doc, text);
  writeFileSync(lib, text);
  writeFileSync(path, JSON.stringify(doc, null, 2));
  const r = checkFolder(dir, { ngspice });
  assert.ok(r.problems.length && r.problems.every((p) => p.rule === "results"), show(r));
}));

test("a recorded value that ngspice doesn't give is refused", { skip: ngspice ? false : "ngspice isn't installed" }, () => inTemp((dir) => {
  const path = join(dir, "ZHO-0420S-05A4.5/views/models/fitted/entry.json"), doc = JSON.parse(readFileSync(path, "utf8"));
  doc.validation.checks[0].points[0].got *= 1.02; // past what another version of ngspice may differ by
  writeFileSync(path, JSON.stringify(doc, null, 2));
  assert.match(show(checkFolder(dir, { ngspice })), /the recorded value is/);
}));

test("another version of ngspice may differ by 1 %, the same one by 0.1 %", () => {
  // NE555DR's astable-starts, recorded with ngspice 47 and as 42 gives it.
  const was = 1.667330568370728, got = 1.675169461579204;
  assert.equal(agrees(was, got, was, false), true);
  assert.equal(agrees(was, got, was, true), false);
  assert.equal(agrees(1, 1.0005, 1, true), true);
  assert.equal(agrees(1, 1.02, 1, false), false);
  assert.equal(agrees(undefined, undefined, 1, true), true);
  for (const [a, b] of [[1, undefined], [undefined, 1], [1, NaN]]) assert.equal(agrees(a, b, 1, false), false);
});

test("without ngspice the check fails rather than passing unrun", () => {
  const was = process.env.NGSPICE;
  process.env.NGSPICE = "/nonexistent/ngspice";
  try {
    assert.ok(checkFolder(parts).problems.some((p) => /isn't installed/.test(p.message)));
  } finally {
    if (was === undefined) delete process.env.NGSPICE;
    else process.env.NGSPICE = was;
  }
});

test("a library folder that is itself a link is refused", { skip: process.platform === "win32" }, () => inTemp((dir) => {
  const link = join(dir, "linked");
  symlinkSync(parts, link);
  assert.deepEqual(checkFolder(link, { simulation: false }).problems.map((p) => p.rule), ["link"]);
}));
