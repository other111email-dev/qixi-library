---
id: shared-bss138
kind: cell
schemaVersion: 3
title: BSS138
library: shared
name: BSS138
partKind: mosfet-n
role: family
source:
  kind: datasheet
  ref: https://www.onsemi.com/pdf/datasheet/bss138-d.pdf
keywords:
  - mosfet
  - n-channel
  - logic level
  - BSS138
  - onsemi
  - SOT-23
  - mosfet-n
  - bss138
datasheet: https://www.onsemi.com/pdf/datasheet/bss138-d.pdf
sourcing:
  manufacturer: onsemi
  mpn: BSS138
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:44:22.066Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:44:22.111Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: Symbol drawn for this part from the datasheet's pinout
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:44:22.065Z
  why: Symbol drawn for this part from the datasheet's pinout
  verification:
    level: unverified
    stale: false
    history: []
---

# BSS138

N-channel logic-level MOSFET, 50 V, 0.22 A, SOT-23-3. Maker: onsemi, order code `BSS138`.

Datasheet read: BSS138/D, Rev. 7, April 2024.

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet.
- The datasheet orders it as `BSS138` or `BSS138-G`, both SOT-23-3 (p1). This part is `BSS138`.
- The model holds at 25 °C with typical values only. It has no breakdown, no diode recovery and no spread. It was not compared with the datasheet's curves or switching times.
- All its parameters but the gate resistance are fitted; the gate-drain capacitance's shape and three diode constants are assumed, not from the datasheet.
- There is no 3D model. The footprint is a name in KiCad's own library (`Package_TO_SOT_SMD:SOT-23`), not a file here; its pad positions match the case outline on p6, but its pads are longer than onsemi's recommended ones.
