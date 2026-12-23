---
id: shared-lm393dr
kind: cell
schemaVersion: 3
title: LM393DR
library: shared
name: LM393DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm393.pdf
keywords:
  - ic
  - lm393dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm393.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM393DR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:57:07.865Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:57:07.922Z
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
  createdAt: 2026-12-23T16:57:07.863Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# LM393DR

LM393 dual comparator, open-collector outputs, 2 V to 30 V, 0 to 70 °C, SOIC-8 (TI package D)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- These are the numbers of the plain LM393. The LM393A and LM393B are other parts with other numbers.
- **The model has no offset voltage and no input common-mode limit.** The real part has up to 5 mV of offset at 25 °C, and its inputs only work up to VCC - 1.5 V at 25 °C, VCC - 2 V from 0 to 70 °C (p8). A circuit that goes past this limit still looks fine in the simulation: check it by hand.
- The model is a typical part at 25 °C. It gives one response time for both directions.
- With coarse time steps (1 µs and more) the simulated output can rise up to 8 % above the pull-up voltage for one step. This is the simulator, not the part: with a maximum step of 0.1 µs it's gone.
- The datasheet's table and curves don't agree on the response time: 1.3 µs at 5 mV overdrive in the table (p10), about 0.9 µs falling and 0.55 µs rising in fig. 5-25 and 5-26 (p15). The model uses the table, the slower one.
- The footprint is a name in KiCad's own library (`Package_SO:SOIC-8_3.9x4.9mm_P1.27mm`), not a file here. TI's drawing D0008A (p43) agrees with the name (8 pins, 1.27 mm pitch, body 3.81 to 3.98 by 4.81 to 5.00 mm). The pads were not compared.
- No 3D shape.
