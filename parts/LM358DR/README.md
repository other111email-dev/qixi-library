---
id: shared-lm358dr
kind: cell
schemaVersion: 3
title: LM358DR
library: shared
name: LM358DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm358.pdf
keywords:
  - ic
  - lm358dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm358.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM358DR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:47:03.446Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:47:03.579Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: drawn for this part
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:47:03.443Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# LM358DR

LM358 dual op amp, single supply 3 V to 30 V, 0.7 MHz, 0 to 70 °C, SOIC-8 (TI package D)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- These are the numbers of the plain LM358. The LM358A, LM358B and LM358BA are other parts with other numbers.
- **The model has no offset voltage and no input common-mode limit.** The real part has up to 7 mV of offset at 25 °C, and its inputs only work up to V+ - 1.5 V at 25 °C, V+ - 2 V from 0 to 70 °C (p10). A circuit that goes past this limit still looks fine in the simulation: check it by hand.
- The model is a typical part at 25 °C without noise, and with no phase margin of its own. Don't use it to judge stability with a capacitive load.
- Two typical output numbers don't agree in the datasheet: 2 V below V+ at 30 V and 10 kΩ in the table (p10), about 1.4 V in fig. 5-46 (p23). The model bends the curve to meet both. The table also gives 40 mA short-circuit current at 10 V, but 30 mA at 15 V with the output at 0 V; the model uses 30 mA.
- The footprint is a name in KiCad's own library (`Package_SO:SOIC-8_3.9x4.9mm_P1.27mm`), not a file here. TI's drawing D0008A (p54) agrees with the name (8 pins, 1.27 mm pitch, body 3.81 to 3.98 by 4.81 to 5.00 mm). The pads were not compared.
- No 3D shape.
