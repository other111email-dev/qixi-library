---
id: shared-ne555dr
kind: cell
schemaVersion: 3
title: NE555DR
library: shared
name: NE555DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/ne555.pdf
keywords:
  - ic
  - ne555dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/ne555.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: NE555DR
  alternates: []
  distributors: {}
revision: 1
revisions:
  - revision: 1
    at: 2026-12-23T17:00:30.363Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T17:00:30.360Z
  why: The common 555 timer, read from TI's datasheet SLFS022K
  verification:
    level: unverified
    stale: false
    history: []
---

# NE555DR

NE555 precision timer, 4.5 V to 16 V, 200 mA output, 0 to 70 °C, SOIC-8 (TI package D)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- The datasheet contradicts itself on some typical values: the table gives a supply current of 10 mA at 15 V with the output low, fig. 5-5 shows about 5 mA; and at 5 V and 5 mA the table gives an output low voltage of 0.1 V, fig. 5-1 about 0.03 V; at 15 V and 100 mA the table gives 2 V, fig. 5-3 about 0.6 V. The model follows the table.
- The thermal table on p5 has a column for the SOIC (D) package, but its heading doesn't name the NE555, so no thermal resistance is given here.
- The model is a typical part at 25 °C. Its CONT pin can take a capacitor but can't be driven, so modulation circuits don't work with it; it has no propagation delay. With time steps of a twentieth of a period the simulated period can be a few percent off: use a hundredth or less.
- The CONT pin is typed passive in the symbol; TI calls it input/output.
- The footprint is a name in KiCad's own library (`Package_SO:SOIC-8_3.9x4.9mm_P1.27mm`), not a file here. TI's drawing D0008A (p28) agrees with the name: 8 pins, 1.27 mm pitch, body 3.81 to 3.98 by 4.81 to 5.00 mm. The pads were not compared.
- No 3D shape.
