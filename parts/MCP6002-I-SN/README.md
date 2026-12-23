---
id: shared-mcp6002-i-sn
kind: cell
schemaVersion: 3
title: MCP6002-I-SN
library: shared
name: MCP6002-I-SN
partKind: opamp
role: family
source:
  kind: datasheet
  ref: https://ww1.microchip.com/downloads/aemDocuments/documents/MSLD/ProductDocuments/DataSheets/MCP6001-1R-1U-2-4-1-MHz-Low-Power-Op-Amp-DS20001733L.pdf
keywords:
  - opamp
  - mcp6002-i/sn
  - microchip technology
datasheet: https://ww1.microchip.com/downloads/aemDocuments/documents/MSLD/ProductDocuments/DataSheets/MCP6001-1R-1U-2-4-1-MHz-Low-Power-Op-Amp-DS20001733L.pdf
sourcing:
  manufacturer: Microchip Technology
  mpn: MCP6002-I/SN
  alternates: []
  distributors: {}
revision: 2
revisions:
  - revision: 1
    at: 2026-12-23T16:43:38.984Z
    by: claude-opus-5-6 via anthropic (claude-opus-5-6)
  - revision: 2
    at: 2026-12-23T16:43:39.076Z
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
  createdAt: 2026-12-23T16:43:38.981Z
  why: drawn for this part
  verification:
    level: unverified
    stale: false
    history: []
---

# MCP6002-I/SN

Dual low-power rail-to-rail op amp, 1 MHz, 1.8 to 6 V supply, -40 to 85 °C, SOIC-8

## Known gaps

- Nobody has checked this part or measured one. An AI (claude-opus-5-6) read the numbers from Microchip's datasheet DS20001733L (2020).
- The order code is MCP6002-I/SN. This folder is called MCP6002-I-SN because a folder name can't contain a slash.
- The named footprint has the pad pitch and width of Microchip's recommended land pattern (PDF p33); its pads are 1.95 mm long, Microchip's 1.55 mm.
- The model has no offset, noise or common-mode limits, and its phase is better than the real part's above 1 MHz, so it shows less ringing with a large capacitor on the output.
