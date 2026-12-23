---
id: shared-lm324dr
kind: cell
schemaVersion: 3
title: LM324DR
library: shared
name: LM324DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm324.pdf
keywords:
  - ic
  - lm324dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm324.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM324DR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:47:22.931Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:47:23.082Z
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
  createdAt: 2026-12-23T16:47:22.928Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# LM324DR

LM324 quad op amp, single supply 3 V to 30 V, 1.2 MHz, 0 to 70 °C, SOIC-14 (TI package D)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- These are the numbers of the plain LM324. The LM324A, LM324B, LM324BA and LM324K are other parts with other numbers.
- **The model has no offset voltage and no input common-mode limit.** The real part has up to 7 mV of offset at 25 °C, and its inputs only work up to VCC - 1.5 V at 25 °C, VCC - 2 V from 0 to 70 °C (p11). A circuit that goes past this limit still looks fine in the simulation: check it by hand.
- The model is a typical part at 25 °C without noise, and with no phase margin of its own. Don't use it to judge stability with a capacitive load.
- The datasheet's slew rate is 0.5 V/µs in the table (p13, ±15 V), but the step in fig. 6-38 (p20) rises at only about 0.33 V/µs. The model uses the table; allow for the slower one.
- Two typical output numbers don't agree either: 28 V high at a 30 V supply and 10 kΩ in the table (p11), about 28.6 V by fig. 6-36 (p20). The model bends the curve to meet both.
- The footprint is a name in KiCad's own library (`Package_SO:SOIC-14_3.9x8.7mm_P1.27mm`), not a file here. TI's drawing D0014A (p49) agrees with the name (14 pins, 1.27 mm pitch, body 3.8 to 4.0 by 8.55 to 8.75 mm). The pads were not compared.
- No 3D shape.
