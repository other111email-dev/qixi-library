---
id: shared-ss14
kind: cell
schemaVersion: 3
title: SS14
library: shared
name: SS14
partKind: diode
role: family
source:
  kind: datasheet
  ref: https://www.vishay.com/docs/88746/ss12.pdf
keywords:
  - diode
  - schottky
  - rectifier
  - SS14-E3/5AT
  - SMA
  - DO-214AC
  - ss14-e3/61t
  - vishay
datasheet: https://www.vishay.com/docs/88746/ss12.pdf
sourcing:
  manufacturer: Vishay
  mpn: SS14-E3/61T
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:37:39.390Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:37:39.458Z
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
  createdAt: 2026-12-23T16:37:39.389Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# SS14

Schottky rectifier, 40 V, 1 A, SMA (Vishay SS14-E3/61T)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- The datasheet prints order codes only for a sister part (SS16-E3/61T, 7 inch reel, and SS16-E3/5AT, 13 inch reel). Vishay's own quality page for this document (vishay.com/en/product/88746/tab/quality) lists SS14-E3/61T and SS14-E3/5AT.
- The datasheet doesn't number the pins. 1 = cathode (the banded end) and 2 = anode is our choice.
- The model's leakage is right at 25 °C only: at 20 V it gives 0.06 mA at 75 °C and 3.0 mA at 150 °C, where Fig. 4 reads 0.17 mA and 9.5 mA. None of the checks covers this.
- At 150 °C the model's forward voltage is checked up to 1 A only: above that it reads too low (0.42 V at 3 A, where Fig. 3 reads 0.49 V). It isn't checked at -40 °C.
- The model never breaks down. The datasheet gives no breakdown voltage, only the 40 V rating.
- The footprint is a name in KiCad's own library (`Diode_SMD:D_SMA`), not a file here. An AI compared KiCad 9.0.9's version with the maker's pad layout on page 4: pad 1 is the banded end, the pads are 2.5 x 1.8 mm (maker: at least 1.52 x 1.68 mm) with a 1.5 mm gap (maker: at most 1.88 mm). They reach 6.5 mm end to end, where the maker's drawing gives 5.28 mm for reference.
- No 3D model.
