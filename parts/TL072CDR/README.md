---
id: shared-tl072cdr
kind: cell
schemaVersion: 3
title: TL072CDR
library: shared
name: TL072CDR
partKind: opamp
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/tl072.pdf
keywords:
  - opamp
  - tl072cdr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/tl072.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: TL072CDR
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:43:32.102Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:43:32.164Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: drawn for this part
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:43:32.099Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# TL072CDR

Dual low-noise FET-input op amp, 5.25 MHz, 20 V/µs, 4.5 to 40 V supply, 0 to 70 °C, SOIC-8 (D)

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from TI's datasheet SLOS080W (July 2025).
- TI makes the TL07x on more than one die. Its note on p10 says a part without the H suffix may be older or newer. The numbers here are the TL07xC's, with those for "all other devices" (not NS, PS or TL07xM). Other makers' TL072 parts differ.
- The named footprint has the pad pitch and width of TI's example (PDF p77); its pads are longer.
- The model has no offset, common-mode range, output current limit or noise. An input too close to the negative supply still works in the model, but not in the real part.
