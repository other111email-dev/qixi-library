---
id: shared-zho-0420s-05a4.5
kind: cell
schemaVersion: 3
title: ZHO-0420S-05A4.5
library: shared
name: ZHO-0420S-05A4.5
partKind: inductor
role: family
keywords:
  - inductor
  - zho-0420s-05a4.5
  - shenzhen zonhen electric appliances
datasheet: https://cdn.sparkfun.com/datasheets/Robotics/ZHO-0420S-05A4.5%20SPECIFICATION.pdf
sourcing:
  manufacturer: Shenzhen Zonhen Electric Appliances
  mpn: ZHO-0420S-05A4.5
  alternates: []
  distributors: {}
board: off
plugsInto:
  connector: JST PH 2-pin housing (PHR-2, supplied on its 50 mm leads)
revision: 5
revisions:
  - revision: 1
    at: 2026-12-11T21:46:40.934Z
    by: claude-code 2.1.325, model not reported via claude-code 2.1.325 (model not reported)
  - revision: 2
    at: 2026-12-13T13:45:07.558Z
    by: claude-code 2.1.325, model not reported via claude-code 2.1.325 (model not reported)
    note: "the solenoid isn't soldered to the board; its leads end in a PHR-2 that plugs into a B2B-PH-K-S header (datasheet p4; Qixi Q0023, D0514, D0515) · edited in place: board off; plugs into JST PH 2-pin housing (PHR-2, supplied on its 50 mm leads); mate parts:JST_PH_B2B-PH-K_1x02_P2.00mm_Vertical; removed footprint (PH2.0_2-pin_lead → Connector_JST:JST_PH_B2B-PH-K_1x02_P2.00mm_Vertical); removed the package parameter · footprint Connector_JST:JST_PH_B2B-PH-K_1x02_P2.00mm_Vertical kept as its own cell parts:JST_PH_B2B-PH-K_1x02_P2.00mm_Vertical (a proposal: Keep or Drop in the Library view; no MPN yet)"
  - revision: 3
    at: 2026-12-14T12:18:57.820Z
    by: claude-code 2.1.325, model not reported
    note: "The cell's 3D shape saved as a STEP file in the cell"
  - revision: 4
    at: 2026-12-23T04:49:43.000Z
    by: claude-opus-5-6
    note: "Cleaned copy for the shared library: work notes and session ids removed, maker's PDF left out (its address and checksum stay), symbol redrawn so that it is not KiCad's, plug and leads removed from the assembly"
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
  createdAt: 2026-12-11T21:46:40.933Z
  modifiedBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
  modifiedAt: 2026-12-23T05:52:06.000Z
  verification:
    level: unverified
    stale: false
    history: []
  why: "The solenoid's PH2.0 plug goes into a JST PH 2-pin header on the board (p4); the solenoid itself mounts by two Ø1.5 holes in its frame."
---

# ZHO-0420S-05A4.5

5 V 1.1 A push solenoid, 4.5 ohm, 4.5 mm stroke, open frame 12 x 11 x 20 mm, PH2.0 lead (SparkFun ROB-11015)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from a scanned specification.
- **The coil inductance is an estimate** (1.5 mH, could be 0.7 to 3 mH or further off); the specification gives none. The turn-off spike and decay time depend on it.
- Coil only: no force, motion or heating.
- The 50 mm leads and their JST PH 2-pin plug (PHR-2) are not in the 3D model.
