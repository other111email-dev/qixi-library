---
id: shared-ao3401a
kind: cell
schemaVersion: 3
title: AO3401A
library: shared
name: AO3401A
partKind: mosfet-p
role: family
source:
  kind: datasheet
  ref: https://www.aosmd.com/sites/default/files/res/datasheets/AO3401A.pdf
keywords:
  - mosfet
  - p-channel
  - logic level
  - load switch
  - AO3401A
  - AOS
  - SOT-23
  - mosfet-p
  - ao3401a
  - alpha & omega semiconductor
datasheet: https://www.aosmd.com/sites/default/files/res/datasheets/AO3401A.pdf
sourcing:
  manufacturer: Alpha & Omega Semiconductor
  mpn: AO3401A
  alternates: []
  distributors: {}
revision: 3
revisions:
  - revision: 1
    at: 2026-12-23T16:54:41.502Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:54:41.618Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: Symbol drawn for this part from the datasheet's pinout
  - revision: 3
    at: 2026-12-23T17:16:45.576Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: "Model: source resistance raised from 1.7 uOhm to 1 mOhm (ngspice often found no solution), drain resistance lowered by as much; a check with every node 2 V higher added"
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:54:41.501Z
  why: Symbol drawn for this part from the datasheet's pinout
  verification:
    level: unverified
    stale: false
    history: []
---

# AO3401A

P-channel MOSFET, -30 V, -4.0 A, SOT-23. Maker: Alpha & Omega Semiconductor, order code `AO3401A`.

Datasheet read: AO3401A, Rev 3.1, December 2023.

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet.
- **Pin numbers:** the datasheet shows which lead is gate, source and drain, but doesn't number them. The numbers 1, 2 and 3 are the usual SOT-23 pad order, set from the datasheet's top view.
- The model holds at 25 °C with typical values only. It has no breakdown, no diode recovery and no spread. It was not compared with the datasheet's curves or switching times.
- All its parameters but the gate resistance are fitted, except the source resistance, which was set to 1 mΩ by hand so that ngspice finds a solution. The gate-drain capacitance's shape and three diode constants are assumed, not from the datasheet.
- There is no 3D model. The footprint is a name in KiCad's own library (`Package_TO_SOT_SMD:SOT-23`), not a file here; its pads are not the maker's recommended land pattern (PO-00001).
