---
id: shared-uln2003adr
kind: cell
schemaVersion: 3
title: ULN2003ADR
library: shared
name: ULN2003ADR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/uln2003a.pdf
keywords:
  - ic
  - uln2003adr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/uln2003a.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: ULN2003ADR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:44:05.025Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:48:44.000Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: off-state input current is at 70 °C
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:44:05.022Z
  why: a common relay and motor driver, from TI's datasheet
  verification:
    level: unverified
    stale: false
    history: []
---

# ULN2003ADR

Seven Darlington low-side switches with clamp diodes, 50 V, 500 mA peak each, 2.7 kΩ inputs for 5 V logic, SOIC-16 (D)

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from TI's datasheet SLRS027T (March 2025).
- "500 mA" is the peak for one output. With several outputs on, or on for long, the limit is much lower: see Figure 5-4 of the datasheet (this package, at 70 °C).
- The named footprint fits TI's package drawing (PDF p33: body 9.8 to 10 x 3.8 to 4 mm, 1.27 mm pitch). TI gives no recommended pads for this package.
- The model's transistors are fitted to a few typical values at 25 °C. It switches faster than the real part and leaves out what happens when a pin goes below E. Its off-state input current is 82 µA at 25 °C; the datasheet gives 50 µA minimum and 65 µA typical at 70 °C only, where the model gives 69 µA.
