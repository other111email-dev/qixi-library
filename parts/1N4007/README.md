---
id: shared-1n4007
kind: cell
schemaVersion: 3
title: 1N4007
library: shared
name: 1N4007
partKind: diode
role: family
source:
  kind: datasheet
  ref: https://www.vishay.com/docs/88503/1n4001.pdf
keywords:
  - diode
  - rectifier
  - 1N4007-E3/73
  - DO-41
  - DO-204AL
  - 1n4007-e3/54
  - vishay
datasheet: https://www.vishay.com/docs/88503/1n4001.pdf
sourcing:
  manufacturer: Vishay
  mpn: 1N4007-E3/54
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:37:33.259Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:37:33.303Z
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
  createdAt: 2026-12-23T16:37:33.258Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# 1N4007

General-purpose rectifier, 1000 V, 1 A, DO-41 (Vishay 1N4007-E3/54)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- The datasheet prints order codes only for a sister part (1N4004-E3/54, 13 inch reel, and 1N4004-E3/73, ammo pack). Vishay's own quality page for this document (vishay.com/en/product/88503/tab/quality) lists 1N4007-E3/54 and 1N4007-E3/73.
- The datasheet doesn't number the leads. 1 = cathode (the banded end) and 2 = anode is our choice.
- The model has no reverse recovery: the datasheet gives no recovery time. In a switching circuit the real diode is much slower than the model.
- The model is for 25 °C only: the datasheet has no forward curve at other temperatures.
- The model's leakage is too high below about 400 V (at 100 V 0.075 µA, where Fig. 5 reads 0.034 µA); only the points from 400 V up are checked.
- The model never breaks down. The datasheet gives no breakdown voltage, only the 1000 V rating.
- The footprint is a name in KiCad's own library (`Diode_THT:D_DO-41_SOD81_P10.16mm_Horizontal`), not a file here. The 10.16 mm lead spacing is our choice; the maker gives none.
- No 3D model.
