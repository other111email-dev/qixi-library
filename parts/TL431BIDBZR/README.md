---
id: shared-tl431bidbzr
kind: cell
schemaVersion: 3
title: TL431BIDBZR
library: shared
name: TL431BIDBZR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/tl431.pdf
keywords:
  - ic
  - tl431bidbzr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/tl431.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: TL431BIDBZR
  alternates: []
  distributors: {}
revision: 1
revisions:
  - revision: 1
    at: 2026-12-23T16:39:40.248Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:39:40.245Z
  why: a common shunt reference, from TI's datasheet
  verification:
    level: unverified
    stale: false
    history: []
---

# TL431BIDBZR

Adjustable precision shunt regulator, 2.495 V reference, 0.5 %, -40 to 85 °C, SOT-23-3 (DBZ)

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from TI's datasheet SLVS543S (May 2024).
- Pinouts of "431" parts in SOT-23 differ. This one is TI's TL431 in the DBZ package: 1 cathode, 2 ref, 3 anode (p4). TI's TL432 has pins 1 and 2 swapped, and other makers' parts may differ too.
- The named footprint has the same pad layout as TI's example (PDF p63), with slightly longer pads (1.475 mm, TI's 1.3 mm).
- The model is for 25 °C. One of its checks fails: its gain at 1 kHz is about 3.5 dB below the datasheet's curve (Fig. 6-10), because the table's typical impedance and reference change give less gain than the curve shows. So it isn't set as the default model. Don't use it to judge stability with a capacitor on the cathode.
