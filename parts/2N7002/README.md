---
id: shared-2n7002
kind: cell
schemaVersion: 3
title: 2N7002
library: shared
name: 2N7002
partKind: mosfet-n
role: family
source:
  kind: datasheet
  ref: https://www.onsemi.com/download/data-sheet/pdf/nds7002a-d.pdf
keywords:
  - N-channel
  - MOSFET
  - logic level
  - small signal
  - SOT-23
  - mosfet-n
  - 2n7002
  - onsemi
datasheet: https://www.onsemi.com/download/data-sheet/pdf/nds7002a-d.pdf
sourcing:
  manufacturer: onsemi
  mpn: 2N7002
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:47:57.061Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:47:57.144Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: symbol drawn for this part; pins from the maker's drawing
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:47:57.058Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# 2N7002

N-channel MOSFET, 60 V, 115 mA, SOT-23 (onsemi 2N7002)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- 4 of the model's checks fail; the failing ones stay listed with the model.
- Fails: drain current vs gate voltage (Fig. 5). The model reads 22 to 28 % high from 3 to 5 V and 38 % low at 2.5 V (4.3 mA, where Fig. 5 reads 7.0 mA). The datasheet's Figs. 1 and 5 disagree, and the model follows Fig. 1.
- Fails: typical gate threshold voltage. The model gives 2.39 V, the datasheet 2.1 V typical (it allows 1 to 2.5 V). Don't use the model to judge switching near the threshold.
- Fails: gate charge. The model needs 0.69 nC to reach 10 V, Fig. 10 shows 1.72 nC. The datasheet's charge curve and capacitances don't agree, and the model follows the capacitances, so real gate drive may need more charge than it shows.
- Fails: one point at a gate voltage of 3 V, 0.1 V across the transistor, 12.5 % high against a 10 % limit.
- The model is fitted up to 0.9 A, at 25 °C only. It has no breakdown, gate resistance, reverse recovery or cut-off leakage from the datasheet.
- The typical curves are shared by 2N7000, 2N7002 and NDS7002A in one datasheet. The 2N7002's limits are looser: on-resistance is up to 7.5 Ω, where the model gives about 1.2 Ω at 10 V.
- The footprint is a name in KiCad's own library (`Package_TO_SOT_SMD:SOT-23`), not a file here. An AI compared KiCad 9.0.9's version with onsemi's drawing (case 318, issue AV, document 98ASB42226B): pads 1, 2 and 3 are in the maker's places, with the same 1.9 mm between 1 and 2. KiCad's pads are longer (1.475 x 0.6 mm, 3.35 mm across; maker 0.95 x 0.56 mm, 2.90 mm across).
- No 3D model.
