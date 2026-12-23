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
revision: 1
revisions:
  - revision: 1
    at: 2026-12-23T16:37:15.893Z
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
- The named footprint's pads were not compared with the maker's drawing (p7), which gives no recommended pads.
- The model is for 25 °C and slow changes. It can't show whether an output capacitor keeps the regulator stable (the maker asks for 22 µF tantalum), and its ripple rejection is better than the real part's.
