---
id: shared-2n3906
kind: cell
schemaVersion: 3
title: 2N3906
library: shared
name: 2N3906
partKind: bjt-pnp
role: family
source:
  kind: datasheet
  ref: https://www.onsemi.com/download/data-sheet/pdf/2n3906-d.pdf
keywords:
  - PNP
  - BJT
  - transistor
  - 2N3906TA
  - 2N3906TAR
  - 2N3906TF
  - 2N3906TFR
  - Fairchild
  - TO-92
  - bjt-pnp
  - 2n3906bu
  - onsemi
datasheet: https://www.onsemi.com/download/data-sheet/pdf/2n3906-d.pdf
sourcing:
  manufacturer: onsemi
  mpn: 2N3906BU
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:43:56.059Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:43:56.102Z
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
  createdAt: 2026-12-23T16:43:56.057Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# 2N3906

PNP general-purpose transistor, 40 V, 200 mA, TO-92 (onsemi 2N3906BU)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- The pin order E B C (1 2 3) is for this maker's TO-92 only; other makers' 2N3906 can differ. The drawing on page 8 lists several pin configurations; the picture on page 2 says which one applies.
- This is the former Fairchild part, 2N3906BU. Nobody checked that it is still sold.
- The datasheet's own curves disagree on gain: about 126 in Fig. 1 (1 V), about 200 in Fig. 15 (10 V), both at 1 mA. The model follows Fig. 1.
- The model's speed is a slow-side limit: the datasheet gives only a minimum transition frequency (250 MHz). Its fall time at 10 mA is about 23 ns, where Fig. 9 reads 36 ns; no check covers that.
- At -40 and 125 °C the model's saturation voltages are off by up to 39 mV; not checked.
- The model has no breakdown and no cut-off leakage from the datasheet, and its noise wasn't fitted.
- The footprint is a name in KiCad's own library (`Package_TO_SOT_THT:TO-92_Inline`), not a file here. It fits the straight leads of the bulk part (BU), not the formed leads of the taped ones. Its holes are 0.75 mm; a lead at its largest (0.56 x 0.52 mm, page 8) is 0.76 mm corner to corner, so the thickest leads may be tight.
- No 3D model.
