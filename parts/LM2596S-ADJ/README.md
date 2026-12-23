---
id: shared-lm2596s-adj
kind: cell
schemaVersion: 3
title: LM2596S-ADJ
library: shared
name: LM2596S-ADJ
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm2596.pdf
keywords:
  - LM2596
  - buck
  - step-down
  - switching regulator
  - adjustable
  - 150 kHz
  - 3 A
  - Texas Instruments
  - TO-263
  - ic
  - lm2596s-adj/nopb
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm2596.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM2596S-ADJ/NOPB
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:54:44.793Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:54:44.975Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: Symbol drawn for this part from the datasheet's pinout
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:54:44.787Z
  why: Symbol drawn for this part from the datasheet's pinout
  verification:
    level: unverified
    stale: false
    history: []
---

# LM2596S-ADJ

Step-down switching regulator, adjustable output, 3 A, 150 kHz, 4.5 V to 40 V in, TO-263-5. Maker: Texas Instruments, order code `LM2596S-ADJ/NOPB`.

Datasheet read: SNVS124G, revised March 2023.

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet.
- This is the adjustable version in TO-263, order code `LM2596S-ADJ/NOPB` (the folder name can't have a slash). The 3.3 V, 5 V and 12 V versions, and the TO-220 package, are other parts.
- **No simulation model:** the datasheet doesn't give the control loop's inner values, so a model would have to guess them.
- It needs an outside diode, inductor, capacitors and two feedback resistors. The datasheet's section 9 says how to choose them; nothing of that is here.
- There is no 3D model. The footprint is a name in KiCad's own library (`Package_TO_SOT_SMD:TO-263-5_TabPin3`), not a file here; its pads cover the lands TI recommends (KTT0005B, p45) but are larger. The tab is pad 3, ground.
