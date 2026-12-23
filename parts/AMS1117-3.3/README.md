---
id: shared-ams1117-3.3
kind: cell
schemaVersion: 3
title: AMS1117-3.3
library: shared
name: AMS1117-3.3
partKind: ic
role: family
source:
  kind: datasheet
  ref: http://www.advanced-monolithic.com/pdf/ds1117.pdf
keywords:
  - ic
  - ams1117-3.3
  - advanced monolithic systems
datasheet: http://www.advanced-monolithic.com/pdf/ds1117.pdf
sourcing:
  manufacturer: Advanced Monolithic Systems
  mpn: AMS1117-3.3
  alternates: []
  distributors: {}
revision: 3
revisions:
  - revision: 1
    at: 2026-12-23T16:37:15.893Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:48:44.000Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
    note: footprint compared with the drawing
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
  createdAt: 2026-12-23T16:37:15.892Z
  why: a common 3.3 V regulator, from the maker's datasheet
  verification:
    level: unverified
    stale: false
    history: []
---

# AMS1117-3.3

3.3 V low-dropout linear regulator, 1 A, SOT-223

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from the maker's datasheet, which carries no revision or date; the PDF was made on 2009-08-27.
- Many makers sell a "1117-3.3". These numbers are for Advanced Monolithic Systems' part only.
- The tab is the output. The datasheet says so for the TO-252 (p1) and for the family's case (p4, Load Regulation), but not on the SOT-223 drawing itself.
- The maker gives no recommended pads. The named footprint fits the leads in its drawing (p7): 2.29 mm pitch, a 2.95 to 3.15 mm wide tab, 6.71 to 7.29 mm across the leads.
- The model is for 25 °C and slow changes. It can't show whether an output capacitor keeps the regulator stable (the maker asks for 22 µF tantalum), and its ripple rejection is better than the real part's.
