---
id: shared-tps-24-360w
kind: cell
schemaVersion: 3
title: TPS-24-360W
library: shared
name: TPS-24-360W
partKind: power
role: family
keywords:
  - power
  - tps-24-360w
  - tycon systems
datasheet: https://tsi.tyconsystems.com/doc/SpecSheets/TPS-24-360W_Solar_Panels_Spec_Sheet.pdf
sourcing:
  manufacturer: Tycon Systems
  mpn: TPS-24-360W
  alternates: []
  distributors: {}
board: off
plugsInto:
  connector: MC-4 solar connectors on 1.1 m cables
revision: 5
revisions:
  - revision: 1
    at: 2026-12-11T20:27:03.119Z
    by: claude-code 2.1.325, model not reported via claude-code 2.1.325 (model not reported)
  - revision: 2
    at: 2026-12-13T13:45:07.642Z
    by: claude-code 2.1.325, model not reported via claude-code 2.1.325 (model not reported)
    note: "a 1956 x 990 mm solar panel isn't on the board; its 1.1 m cables end in MC-4 connectors (datasheet p1, p2; Qixi Q0023) · edited in place: board off; plugs into MC-4 solar connectors on 1.1 m cables"
  - revision: 3
    at: 2026-12-14T12:18:49.645Z
    by: claude-code 2.1.325, model not reported
    note: "The cell's 3D shape saved as a STEP file in the cell"
  - revision: 4
    at: 2026-12-23T04:49:43.000Z
    by: claude-opus-5-6
    note: "Cleaned copy for the shared library: work notes and session ids removed, maker's PDF left out (its address and checksum stay), symbol redrawn so that it is not KiCad's"
  - revision: 5
    at: 2026-12-23T05:52:06.000Z
    by: claude-opus-5-6
    note: "Library named shared (ids shared-…)"
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-code
    model: claude-code 2.1.325, model not reported
    provider: claude-code 2.1.325 (model not reported)
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-11T20:27:03.118Z
  modifiedBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
  modifiedAt: 2026-12-23T05:52:06.000Z
  why: "Not a PCB part: no PCB footprint; its mounting is mechanical (Niulang 3D view)."
  verification:
    level: unverified
    stale: false
    history: []
---

# TPS-24-360W

24 V 360 W 72-cell monocrystalline solar panel, 1956 x 990 x 40 mm, MC-4 leads

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's spec sheet.
- The model matches the sheet's table. It does not match the sheet's printed I-V curves, so those 3 checks fail: near open circuit the model gives less current than the 1000 W/m² curve, and more than the 800 and 900 W/m² curves.
- No partial shading, bypass diodes or heating. Low light is extrapolated.
