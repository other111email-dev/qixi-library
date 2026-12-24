# Add or fix a part

Open a pull request. Ben reads each one before it goes in. An automatic check runs first; if it's your first pull request here, the check waits until Ben starts it.

## Rules

1. **You may give it away.** Everything here is CC0 1.0: no conditions, for anyone. Only add work that is yours to give.
2. **Every number has a source.** Say which datasheet, revision and page, or how you measured it. Mark an estimate as an estimate. Leave out what you don't know. Never fill a gap with a guess.
3. **No makers' files.** No datasheet PDFs, vendor SPICE models or vendor CAD. Give the datasheet's web address, revision and SHA-256 checksum instead.
4. **Nothing from KiCad's libraries.** Their licence (CC-BY-SA 4.0) isn't CC0. That covers symbols, footprints and 3D models, also redrawn line for line. You may *name* a KiCad footprint; people get it from their own KiCad.
5. **Nothing private.** No file paths, chats, email addresses or work done for an employer.
6. **Honest labels.** Parts stay `unverified`. AI work says which model made it. Failing checks stay in and are listed under "Known gaps".

If a third party's file with another free licence is ever needed, ask in an issue first: it would keep its own licence and be listed in the README. There are none today.

## What is in a part

Make the part in Qixi, in a library called `shared`, then copy its folder into `parts/`. The folder name is the part number.

| File | What it holds | Needed |
|---|---|---|
| `README.md` | id, maker, who made it, its history, and "Known gaps" | yes |
| `views/symbol/symbol.json` | the schematic symbol | yes |
| `views/datasheet/datasheet.jsonl`, `data/*.csv` | where the numbers come from, and the numbers | yes |
| `views/layout/footprint.json` | a footprint's name, or settings for one of Qixi's generators | if it goes on a board |
| `views/models/<name>/entry.json`, `<name>.lib` | a SPICE subcircuit, its checks against the datasheet, and their results | no |
| `views/3d/`, `views/assembly/` | the 3D shape made in Qixi, and its STEP file | no |

Anything else is refused, and so are links to files, programs, archives and very large files. The limits are at the top of [tools/rules.mjs](tools/rules.mjs).

A simulation model may use ordinary SPICE elements and ngspice's built-in models. All of it goes inside one `.subckt`, helpers too, without `.options`, so it can't change anything else in the circuit of whoever uses it. A helper's name starts with the model's (`LM358_TI_ch` in `LM358_TI`), or two models could break each other. Don't call a port `gnd`: ngspice ties it to 0 V whatever it is wired to, so use `vss` or `com`. It can't have `.control` blocks, `.include` or `.lib`, comments starting `*#`, or anything that reads a file: ngspice would run commands or open files on the computer of whoever uses the part.

## Check it yourself

You need [Node](https://nodejs.org) 20 or newer, and [ngspice](https://ngspice.sourceforge.io) for the simulations.

```bash
node tools/check.mjs
```

The check looks at the format, sizes, sources, licences and private data, and compares symbols and 3D models with KiCad's. Then it runs each part's simulations and compares them with the recorded results: each value within 0.1 %, or 1 % on another version of ngspice than the recorded one, and the same checks passing. It can't tell whether a number is right, and it only finds KiCad drawings that were copied, moved, turned or renamed, not ones that were changed.

## The format will change

The part format is version 0.x. When it changes, the parts here are converted along with it, and Qixi converts the copies people already have.
