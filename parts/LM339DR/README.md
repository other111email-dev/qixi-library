---
id: shared-lm339dr
kind: cell
schemaVersion: 3
title: LM339DR
library: shared
name: LM339DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm339.pdf
keywords:
  - ic
  - lm339dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm339.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM339DR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:57:16.132Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:57:16.178Z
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
  createdAt: 2026-12-23T16:57:16.130Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# LM339DR

LM339 quad comparator, open-collector outputs, 2 V to 30 V, 0 to 70 °C, SOIC-14 (TI package D)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- These are the numbers of the plain LM339. The LM339A and LM339B are other parts with other numbers.
- Channel names 1 and 2 differ between makers: other LM339 drawings may call pin 1 output 2. TI says so on p4. Go by the pin numbers.
- **The model has no offset voltage and no input common-mode limit.** The real part has up to 5 mV of offset at 25 °C, and its inputs only work up to VCC - 1.5 V at 25 °C, VCC - 2 V from 0 to 70 °C (p10). A circuit that goes past this limit still looks fine in the simulation: check it by hand.
- The model is a typical part at 25 °C. It gives one response time for both directions, and the same supply current at every voltage.
- With coarse time steps (1 µs and more) the simulated output can rise up to 8 % above the pull-up voltage for one step. This is the simulator, not the part: with a maximum step of 0.1 µs it's gone.
- The table and the curves don't agree on the output: 150 mV at 4 mA and 16 mA at 1.5 V in the table (p10), about 110 mV and 20 mA in fig. 6-20 (p16). The model uses the table, the weaker one.
- The footprint is a name in KiCad's own library (`Package_SO:SOIC-14_3.9x8.7mm_P1.27mm`), not a file here. TI's drawing D0014A (p37) agrees with the name (14 pins, 1.27 mm pitch, body 3.8 to 4.0 by 8.55 to 8.75 mm). The pads were not compared.
- No 3D shape.
