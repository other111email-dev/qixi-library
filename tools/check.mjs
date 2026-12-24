// The check every pull request must pass (CC0-1.0). Needs Node 20 or newer; the simulations need ngspice.
//   node tools/check.mjs [library folder, default parts/] [--no-simulation]
// Reads the folder as data: nothing in it is run except, once the rules pass, its SPICE models in ngspice.
import { appendFileSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkLibrary, LIMITS, readFingerprints } from "./rules.mjs";
import { findNgspice, simulate } from "./simulate.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));

/** Everything in a folder, links not followed. */
export function readFolder(dir) {
  const out = [];
  const walk = (rel) => {
    for (const name of readdirSync(join(dir, rel)).sort()) {
      const path = rel ? `${rel}/${name}` : name, s = lstatSync(join(dir, path));
      const type = s.isSymbolicLink() ? "link" : s.isDirectory() ? "dir" : s.isFile() ? "file" : "other";
      out.push({ path, type, size: s.size, executable: type === "file" && process.platform !== "win32" && (s.mode & 0o111) !== 0, read: () => readFileSync(join(dir, path)) });
      if (type === "dir") walk(path);
      if (out.length > 200_000) throw new Error("too many files");
    }
  };
  walk("");
  return out;
}

/**
 * A contributor's file name or text for the log and the summary: one line, no control characters, and nothing GitHub's
 * runner reads as a command in a log (`::name::`, `##[name]`).
 */
export const plain = (s) => String(s).slice(0, 400).replace(/[^\x20-\x7E\u00A0-\u024F\u0370-\u03FF\u2000-\u200A\u2010-\u2027]/g, "?").replace(/::/g, ": :").replace(/##\[/g, "## [");

const version = (s) => /ngspice-([\w.]+)/.exec(s ?? "")?.[1];

/**
 * Whether a recorded value (what people see) is what ngspice gives here. 1e-3 on the version it was recorded with:
 * ngspice's own relative tolerance (its RELTOL default). Another version can take other time steps, so 1 % there (chosen:
 * 42 gave switching times up to 0.47 % from 47's). Whether a check passes is compared apart from this, with no slack.
 */
export function agrees(was, got, expect, sameVersion) {
  if (was === got) return true;
  return typeof was === "number" && typeof got === "number" && Math.abs(was - got) <= (sameVersion ? 1e-3 : 1e-2) * Math.max(Math.abs(was), Math.abs(got), Math.abs(expect));
}

export function checkFolder(dir, { simulation = true, ngspice } = {}) {
  // A pull request could make parts/ itself a link to parts that pass.
  if (lstatSync(resolve(dir)).isSymbolicLink()) return { problems: [{ path: "(the library folder)", rule: "link", message: "it is a link, not a folder" }], notes: [], parts: [], lines: [] };
  const r = checkLibrary(readFolder(dir), { kicad: readFingerprints(readFileSync(join(here, "kicad-fingerprints.txt"), "utf8")) });
  const lines = [];
  if (!r.problems.length && simulation) {
    const ng = ngspice ?? findNgspice();
    if (!ng) r.problems.push({ path: "(simulations)", rule: "results", message: "ngspice isn't installed, so the parts' simulations couldn't be run" });
    else {
      lines.push(`Simulated with ${ng.version}.`);
      for (const m of r.parts.flatMap((p) => p.models)) {
        const got = simulate(ng, m), said = new Map(m.doc.validation.checks.map((c) => [c.id, c.pass]));
        const same = version(m.doc.validation.simulator) === version(ng.version);
        got.forEach((c, i) => c.points.forEach((p, j) => {
          const was = m.doc.validation.checks[i].points[j].got ?? undefined;
          if (agrees(was, p.got, p.expect, same)) return;
          r.problems.push({ path: m.path, rule: "results", message: `check ${c.id}: the recorded value is ${was ?? "nothing"}, but ngspice gives ${p.got ?? "nothing"} here` });
        }));
        for (const c of got) {
          if (c.pass === said.get(c.id)) continue;
          if (c.edge) {
            r.notes.push({ path: m.path, message: `check ${c.id} sits on its limit: recorded as ${said.get(c.id) ? "passing" : "failing"}, ${c.pass ? "passes" : "fails"} here by rounding` });
            continue;
          }
          const v = c.points.map((p) => `${p.got ?? "nothing"} for ${p.expect}`).join(", ");
          r.problems.push({ path: m.path, rule: "results", message: `check ${c.id} is recorded as ${said.get(c.id) ? "passing" : "failing"} but ${c.pass ? "passes" : "fails"} here (${c.error ?? `got ${v} ${c.unit ?? ""}`.trim()})` });
        }
        lines.push(`${m.path}: ${got.filter((c) => c.pass).length} of ${got.length} checks pass${got.every((c) => c.pass) ? "" : `; failing: ${got.filter((c) => !c.pass).map((c) => c.id).join(", ")}`}`);
      }
    }
  }
  return { ...r, lines };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const dir = args.find((a) => !a.startsWith("--")) ?? join(here, "..", "parts");
  let r;
  try {
    r = checkFolder(dir, { simulation: !args.includes("--no-simulation") });
  } catch (e) {
    r = { problems: [{ path: "(the check itself)", rule: "format", message: `stopped: ${e.message}` }], notes: [], parts: [], lines: [] };
  }
  const out = [
    ...r.lines.map(plain),
    ...r.notes.slice(0, 200).map((n) => `Note: ${plain(n.path)}: ${plain(n.message)}`),
    ...r.problems.slice(0, 200).map((p) => `REFUSED [${p.rule}] ${plain(p.path)}: ${plain(p.message)}`),
    r.problems.length ? `${r.problems.length} problem(s) in ${r.parts.length} part(s).` : `${r.parts.length} part(s): no problems found by the rules${args.includes("--no-simulation") ? " (simulations not run)" : ""}. This doesn't check that the numbers are right; a person does.`,
  ];
  console.log(out.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\`\`\`\`text\n${out.join("\n").replaceAll("````", "???")}\n\`\`\`\`\n`);
  process.exitCode = r.problems.length ? 1 : 0;
}
export { LIMITS };
