---
id: shared-l7805cdt-tr
kind: cell
schemaVersion: 3
title: L7805CDT-TR
library: shared
name: L7805CDT-TR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.st.com/resource/en/datasheet/l78.pdf
keywords:
  - ic
  - l7805cdt-tr
  - stmicroelectronics
datasheet: https://www.st.com/resource/en/datasheet/l78.pdf
sourcing:
  manufacturer: STMicroelectronics
  mpn: L7805CDT-TR
  alternates: []
  distributors: {}
revision: 3
revisions:
  - revision: 1
    at: 2026-12-23T16:38:06.806Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:48:44.000Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: known gaps corrected from the datasheet
  - revision: 3
    at: 2026-12-23T16:57:24.866Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: "model: right when the ground pin isn't at 0 V"
provenance:
  origin: ai
  createdBy:
    kind: agent
    id: claude-opus-5-6
    model: claude-opus-5-6
    provider: anthropic
    onBehalfOf: Ben
    role: engineer
  createdAt: 2026-12-23T16:38:06.803Z
  why: a common 5 V regulator, from ST's datasheet
  verification:
    level: unverified
    stale: false
    history: []
---

# L7805CDT-TR

5 V positive linear regulator, up to 1.5 A, DPAK (TO-252)

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from ST's datasheet DS0422 Rev 38.
- The datasheet draws the DPAK's pins with names but no numbers (p3, Fig. 2). Here 1 is INPUT, 2 the tab (GND), 3 OUTPUT, matched by position to the pads of the named KiCad footprint. The drawing doesn't name the short middle lead; it is cut short and has no pad.
- The named footprint has the same pad layout as ST's recommended one (p41, Fig. 43) but not the same sizes: its lead pads are 1.2 x 2.2 mm, ST's 1.5 x 2.8 mm.
- The model is for 25 °C and slow changes: no heating, thermal shutdown, drift, noise or transients. Its dropout and current limit are partly fitted to curves read by eye.
