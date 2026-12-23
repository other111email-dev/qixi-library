---
id: shared-1n4148
kind: cell
schemaVersion: 3
title: 1N4148
library: shared
name: 1N4148
partKind: diode
role: family
source:
  kind: datasheet
  ref: https://www.vishay.com/docs/81857/1n4148.pdf
keywords:
  - diode
  - switching
  - small signal
  - 1N4148TR
  - 1N914
  - DO-35
  - 1n4148-tap
  - vishay
datasheet: https://www.vishay.com/docs/81857/1n4148.pdf
sourcing:
  manufacturer: Vishay
  mpn: 1N4148-TAP
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:37:27.226Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:37:27.291Z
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
  createdAt: 2026-12-23T16:37:27.224Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# 1N4148

Small-signal fast switching diode, 75 V, 300 mA, DO-35 (Vishay 1N4148-TAP)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- The datasheet doesn't number the leads. 1 = cathode (the banded end) and 2 = anode is our choice.
- The model joins the typical forward curve with the maximum capacitance and nearly the maximum recovery time, so it switches slower than a typical diode.
- The model's leakage is right at 25 °C only: at 20 V it gives 0.15 µA at 75 °C and 5.8 µA at 150 °C, where Fig. 3 reads 0.34 µA and 17 µA. None of the checks covers this.
- The model never breaks down: the datasheet gives only a minimum breakdown voltage (100 V).
- The footprint is a name in KiCad's own library (`Diode_THT:D_DO-35_SOD27_P10.16mm_Horizontal`), not a file here. The 10.16 mm lead spacing is our choice; the maker gives none.
- No 3D model.
