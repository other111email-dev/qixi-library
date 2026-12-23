---
id: shared-sn74hc595dr
kind: cell
schemaVersion: 3
title: SN74HC595DR
library: shared
name: SN74HC595DR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/sn74hc595.pdf
keywords:
  - 74HC595
  - SN74HC595
  - shift register
  - serial in parallel out
  - 3-state
  - logic
  - Texas Instruments
  - SOIC-16
  - ic
  - sn74hc595dr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/sn74hc595.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: SN74HC595DR
  alternates: []
  distributors: {}
revision: 3
revisions:
  - revision: 1
    at: 2026-12-23T16:47:51.139Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:47:51.259Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: Symbol drawn for this part from the datasheet's pinout
  - revision: 3
    at: 2026-12-23T17:03:09.639Z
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
  createdAt: 2026-12-23T16:47:51.138Z
  why: Symbol drawn for this part from the datasheet's pinout
  verification:
    level: unverified
    stale: false
    history: []
---

# SN74HC595DR

8-bit shift register with output register and 3-state outputs, 2 V to 6 V, SOIC-16. Maker: Texas Instruments, order code `SN74HC595DR`.

Datasheet read: SCLS041J, revised October 2021.

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet.
- This is the narrow SOIC-16 tape-and-reel order code, `SN74HC595DR`. The wide one (`SN74HC595DWR`) needs another footprint.
- **VCC pin:** the datasheet's pin table leaves out the number for VCC. Pin 16 is read from the drawing on the same page.
- The model needs an ngspice with its XSPICE code models installed (the usual packages have them). It holds at 25 °C with typical values, from 2 V to 6 V.
- In the model both registers start at 0; a real part starts in an unknown state. It doesn't check set-up times, pulse widths or the top clock frequency, switches every input at half the supply (the datasheet gives only limits), and turns its outputs off as fast as on, which is faster than the datasheet says.
- There is no 3D model. The footprint is a name in KiCad's own library (`Package_SO:SOIC-16_3.9x9.9mm_P1.27mm`), not a file here; it was chosen by its name's size against the D (R-PDSO-G16) drawing on p26.
