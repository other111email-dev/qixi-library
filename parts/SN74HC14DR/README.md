---
id: shared-sn74hc14dr
kind: cell
schemaVersion: 3
title: SN74HC14DR
library: shared
name: SN74HC14DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/sn74hc14.pdf
keywords:
  - 74HC14
  - SN74HC14
  - hex inverter
  - schmitt trigger
  - logic
  - Texas Instruments
  - SOIC-14
  - ic
  - sn74hc14dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/sn74hc14.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: SN74HC14DR
  alternates: []
  distributors: {}
revision: 3
revisions:
  - revision: 1
    at: 2026-12-23T16:47:29.836Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:47:30.030Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: Symbol drawn for this part from the datasheet's pinout
  - revision: 3
    at: 2026-12-23T16:57:39.421Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: "Model: ground port renamed VSS (ngspice ties a port called GND to node 0, wrong with a shifted ground); a check with the ground pin at 2 V added"
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:47:29.833Z
  why: Symbol drawn for this part from the datasheet's pinout
  verification:
    level: unverified
    stale: false
    history: []
---

# SN74HC14DR

Six inverters with Schmitt-trigger inputs, 2 V to 6 V, SOIC-14. Maker: Texas Instruments, order code `SN74HC14DR`.

Datasheet read: SCLS085L, revised February 2025.

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet.
- This is the SOIC-14 tape-and-reel order code, `SN74HC14DR`. Other packages have the same pin numbers except the 20-pin FK, but would need another footprint.
- The model holds at 25 °C with typical values, from 2 V to 6 V. It has no input clamp diodes, no supply current of its own and no spread. The output is a plain resistance, so short-circuit current is too high.
- The datasheet's typical thresholds at 6 V are 3.3 V and 2 V (p5). The thresholds of a real part can lie anywhere in its wide limits: don't rely on the typical ones.
- There is no 3D model. The footprint is a name in KiCad's own library (`Package_SO:SOIC-14_3.9x8.7mm_P1.27mm`), not a file here; it was chosen by its name's size against drawing D0014A on p34.
