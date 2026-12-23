// Planted bad parts, one per refusal (CC0-1.0): each changes a copy of a good library folder in memory, never on disk.
// The expected rule is what checkLibrary must give. Used by tools/test.mjs, and by Qixi's own tests of its copy.
const enc = new TextEncoder(), dec = new TextDecoder();
const P = "GL55-GL56", ENTRY = `${P}/views/models/fitted/entry.json`, LIB = `${P}/views/models/fitted/fitted.lib`;
const SYM = `${P}/views/symbol/symbol.json`, FP = `${P}/views/layout/footprint.json`, DS = `${P}/views/datasheet/datasheet.jsonl`;
const STEP = `${P}/views/3d/imported/GL55-GL56-3d.step`, R = `${P}/README.md`;

const file = (path, content, more = {}) => {
  const b = typeof content === "string" ? enc.encode(content) : content;
  return { path, type: "file", size: b.length, read: () => b, ...more };
};
const add = (path, content = "x", more) => (l) => [...l, file(path, content, more)];
const edit = (path, fn) => (l) => {
  let hit = false;
  const out = l.map((e) => {
    if (e.path !== path) return e;
    const was = dec.decode(e.read()), now = fn(was);
    hit = now !== was;
    return file(path, now);
  });
  if (!hit) throw new Error(`the sample changes nothing in ${path}`);
  return out;
};
const json = (path, fn) => edit(path, (t) => {
  const o = JSON.parse(t);
  fn(o);
  return JSON.stringify(o, null, 2);
});
const header = (fn) => edit(DS, (t) => {
  const [a, ...rest] = t.split("\n"), o = JSON.parse(a);
  fn(o);
  return [JSON.stringify(o), ...rest].join("\n");
});
const model = (line) => edit(LIB, (t) => t.replace(".ends GL55XX", `${line}\n.ends GL55XX`));
const check0 = (fn) => json(ENTRY, (o) => fn(o.checks[0]));

/** [name, rule, change] */
export const BAD_SAMPLES = [
  // Commands and files through the simulation
  ["a .control block", "simulation", model(".control\nshell echo hi\n.endc")],
  ["a command in a *# comment", "simulation", model("*#shell echo hi")],
  ["a command in a ## comment", "simulation", model("##shell echo hi")],
  ["a byte order mark before a command", "text", model("\uFEFF##shell echo hi")],
  ["a command after .end", "simulation", edit(LIB, (t) => `${t}.end\n*#shell echo hi\n`)],
  ["*ng_script", "simulation", edit(LIB, (t) => `*ng_script\n${t}`)],
  ["a lone carriage return hiding a line", "text", model("* note\r.include x")],
  [".include", "simulation", model(".include ../../../secret.lib")],
  [".lib", "simulation", model(".lib /etc/passwd typ")],
  [".inc continued", "simulation", model(".inc\n+ other.lib")],
  ["backquotes", "simulation", model(".param q=`echo 1`")],
  ["a code model that reads a file", "simulation", model(".model t table2d(offset=0)")],
  ["a code model that starts a program", "simulation", model('.model\n+ p d_process(clk_delay=1n)')],
  ["a file parameter", "simulation", model(".model s sine(file=1)")],
  ["compiled code (N element)", "simulation", model("N1 a b thing")],
  ["an unknown card", "simulation", model(".csparam x=1")],
  ["a command in a check's bench", "simulation", check0((c) => (c.bench += "\n.control\nshell echo hi\n.endc"))],
  ["a second line in a check's analysis", "simulation", check0((c) => (c.analysis = "tran 1n 10u\nshell ls"))],
  ["a second line in a check's vector", "simulation", check0((c) => (c.measure.vector = "v(a)\nshell ls"))],
  ["a redirect in a check's vector", "simulation", check0((c) => (c.measure.vector = "v(a) > out"))],
  // Paths, links, programs, sizes
  ["a path that leaves the folder", "path", add("../evil.json")],
  ["an absolute path", "path", add("/tmp/evil.json")],
  ["a Windows path", "path", add("GL55-GL56\\evil.json")],
  ["a symbolic link", "link", (l) => [...l, { path: `${P}/views/models/fitted/other.lib`, type: "link", size: 10, read: () => enc.encode("/etc/passwd") }]],
  ["a device or pipe", "link", (l) => [...l, { path: `${P}/pipe`, type: "other", size: 0, read: () => enc.encode("") }]],
  ["an executable file", "program", (l) => l.map((e) => (e.path === LIB ? { ...e, executable: true } : e))],
  ["a script", "program", add(`${P}/setup.sh`)],
  ["a Windows program", "program", add(`${P}/views/models/fitted/x.dll`)],
  ["compiled model code", "program", add(`${P}/views/models/fitted/x.osdi`)],
  ["an archive", "archive", add(`${P}/part.zip`)],
  ["an unknown file", "layout", add(`${P}/notes.txt`)],
  ["a chat", "layout", add(`${P}/chat/index.jsonl`)],
  ["a hidden file", "name", add(`${P}/.gitattributes`)],
  ["a Windows device name", "name", add(`${P}/views/datasheet/data/con.csv`)],
  ["two names that differ in capitals", "name", add(`${P}/readme.md`)],
  ["an oversized model", "size", edit(LIB, (t) => t + "* x\n".repeat(20_000))],
  ["an oversized 3D model", "size", (l) => l.map((e) => (e.path === STEP ? { ...e, size: 50_000_000 } : e))],
  ["too many files", "size", (l) => [...l, ...Array.from({ length: 80 }, (_, i) => file(`${P}/views/datasheet/data/t${i}.csv`, "a\n1\n"))]],
  ["bytes that aren't text", "text", add(`${P}/views/datasheet/data/x.csv`, new Uint8Array([0xff, 0xfe, 0]))],
  ["text direction tricks", "text", edit(R, (t) => `${t}\u202Etxt\n`)],
  ["a spreadsheet formula", "program", add(`${P}/views/datasheet/data/x.csv`, "a,b\n=1+1,2\n")],
  ["an unknown generator", "program", json(FP, (o) => (o.generator = { id: "my.program", version: 1 }))],
  // Other people's work
  ["a maker's PDF", "maker-pdf", add(`${P}/views/datasheet/source/C125627.pdf`)],
  ["a datasheet record naming a kept PDF", "maker-pdf", header((o) => (o.sources[0].file = "source/C125627.pdf"))],
  ["a vendor's model", "vendor", json(ENTRY, (o) => (o.source.kind = "vendor"))],
  ["a vendor's copyright line", "simulation", model("* Copyright 2020 Some Vendor")],
  ["a vendor's STEP file", "vendor", edit(STEP, (t) => t.replace("HEADER;", "HEADER;\n/* Copyright Some Vendor */"))],
  ["a KiCad footprint file", "kicad-file", add(`${P}/views/layout/R_LDR.kicad_mod`)],
  ["a footprint with a drawing in it", "format", json(FP, (o) => (o.byPackage["5mm"].pads = [{ number: "1" }]))],
  ["a KiCad symbol library file", "kicad-file", add(`${P}/views/symbol/x.kicad_sym`)],
  ["a KiCad symbol by name", "kicad-symbol", json(SYM, (o) => (o.symbol.libId = "Device:R_Photo"))],
  ["a KiCad 3D model by its header", "kicad-model", edit(STEP, (t) => t.replace("Niulang (D0212)", "kicad StepUp"))],
  // Private things
  ["a home folder path", "private", edit(R, (t) => `${t}\nSee /home/someone/parts\n`)],
  ["a Windows user path", "private", edit(R, (t) => `${t}\nSee C:\\Users\\someone\\parts\n`)],
  ["an email address", "private", edit(R, (t) => `${t}\nAsk someone@example.com\n`)],
  ["an access key", "private", edit(R, (t) => `${t}\nghp_${"a".repeat(30)}\n`)],
  ["a file: address", "private", json(ENTRY, (o) => (o.source.datasheet = "file:///x.pdf"))],
  ["a path with a variable", "private", json(ENTRY, (o) => (o.method += " ${HOME}/x"))],
  // Links
  ["a picture in the README", "link", edit(R, (t) => `${t}\n![x](https://example.com/x.png)\n`)],
  ["HTML in the README", "link", edit(R, (t) => `${t}\n<script>x</script>\n`)],
  ["a link that runs something", "link", edit(R, (t) => `${t}\n[x](javascript:alert(1))\n`)],
  ["a datasheet address that isn't one", "link", header((o) => (o.sources[0].url = "javascript:alert(1)"))],
  // Labels, sources and results
  ["claims a person's check", "label", edit(R, (t) => t.replace("level: unverified", "level: verified"))],
  ["carries a review", "label", json(ENTRY, (o) => (o.review = { level: "verified", by: "someone" }))],
  ["says failing checks pass", "label", json(ENTRY, (o) => (o.validation.pass = true))],
  ["is the default although checks fail", "label", json(ENTRY, (o) => (o.default = true))],
  ["hides failing checks from Known gaps", "gaps", edit(R, (t) => t.replace(/fail/g, "differ"))],
  ["no Known gaps", "gaps", edit(R, (t) => t.replace("## Known gaps", "## Notes"))],
  ["AI work without a model", "provenance", json(ENTRY, (o) => delete o.provenance.model)],
  ["no maker", "source", edit(R, (t) => t.replace(/  manufacturer: .*\n/, "  note: x\n"))],
  ["a number without its place", "source", json(ENTRY, (o) => delete o.numbers[0].where)],
  ["a number from nowhere", "source", json(ENTRY, (o) => (o.numbers[0].from = "known"))],
  ["a check point without its place", "source", json(ENTRY, (o) => delete o.checks[0].points[0].where)],
  ["a claim without its source", "source", edit(DS, (t) => t.replace('"id":"family.vmax","at"', '"id":"family.vmax","was"').replace('"source":"s1","table"', '"source":"s9","table"'))],
  ["a source without its checksum", "source", header((o) => delete o.sources[0].sha256)],
  ["a changed model with old results", "results", edit(LIB, (t) => t.replace("pr10=15k", "pr10=16k"))],
  ["no results", "results", json(ENTRY, (o) => delete o.validation)],
  // Format
  ["another part's id", "id", edit(R, (t) => t.replace("id: shared-gl55-gl56", "id: shared-tps-24-360w"))],
  ["points at a cell that isn't here", "outside", edit(`${P}/views/3d/3d.jsonl`, (t) => t.replace('"cell:shared-gl55-gl56"', '"cell:my-project-board"'))],
  ["broken JSON", "format", edit(SYM, (t) => t.slice(0, -5))],
  ["YAML beyond plain values", "format", edit(R, (t) => t.replace("title: GL55-GL56", "title: &a GL55-GL56"))],
  ["a newer library format", "format", edit("README.md", (t) => t.replace("schemaVersion: 9", "schemaVersion: 99"))],
];
