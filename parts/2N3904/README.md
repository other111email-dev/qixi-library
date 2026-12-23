---
id: shared-2n3904
kind: cell
schemaVersion: 3
title: 2N3904
library: shared
name: 2N3904
partKind: bjt-npn
role: family
source:
  kind: datasheet
  ref: https://www.onsemi.com/download/data-sheet/pdf/pzt3904-d.pdf
keywords:
  - NPN
  - BJT
  - transistor
  - 2N3904TA
  - 2N3904TAR
  - 2N3904TF
  - 2N3904TFR
  - Fairchild
  - TO-92
  - bjt-npn
  - 2n3904bu
  - onsemi
datasheet: https://www.onsemi.com/download/data-sheet/pdf/pzt3904-d.pdf
sourcing:
  manufacturer: onsemi
  mpn: 2N3904BU
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:43:46.428Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:43:46.501Z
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
  createdAt: 2026-12-23T16:43:46.426Z
  why: symbol drawn for this part; pins from the maker's drawing
  verification:
    level: unverified
    stale: false
    history: []
---

# 2N3904

NPN general-purpose transistor, 40 V, 200 mA, TO-92 (onsemi 2N3904BU)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from the maker's datasheet and the curves by code from its drawings.
- The pin order E B C (1 2 3) is for this maker's TO-92 only; other makers' 2N3904 can differ.
- onsemi's older datasheet 2N3903/D covers another 2N3904 (order codes such as 2N3904G) and marks it obsolete. This part is the former Fairchild one, 2N3904BU. Nobody checked that it is still sold.
- The datasheet's own curves disagree on gain: about 229 in Fig. 1, about 130 in Fig. 15, both at 1 mA. The model follows Fig. 1.
- The storage time follows a curve whose temperature labels may be swapped (Fig. 13). If they are, the typical value is nearer 115 ns than 159 ns.
- The model's collector-emitter saturation voltage is up to 26 mV too low below 1 mA, which no check covers. At -40 and 125 °C the saturation voltages are off by up to 42 mV, also not checked.
- The model has no breakdown and no cut-off leakage from the datasheet, and its noise wasn't fitted.
- The footprint is a name in KiCad's own library (`Package_TO_SOT_THT:TO-92_Inline`), not a file here. It fits the straight leads of the bulk part (BU), not the formed leads of the taped ones. Its holes are 0.75 mm; a lead at its largest (0.56 x 0.52 mm, page 11) is 0.76 mm corner to corner, so the thickest leads may be tight.
- No 3D model.
