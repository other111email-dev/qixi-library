---
id: shared-lm317dcyr
kind: cell
schemaVersion: 3
title: LM317DCYR
library: shared
name: LM317DCYR
partKind: ic
role: family
source:
  kind: datasheet
  ref: https://www.ti.com/lit/ds/symlink/lm317.pdf
keywords:
  - ic
  - lm317dcyr
  - texas instruments
datasheet: https://www.ti.com/lit/ds/symlink/lm317.pdf
sourcing:
  manufacturer: Texas Instruments
  mpn: LM317DCYR
  alternates: []
  distributors: {}
revision: 1
revisions:
  - revision: 1
    at: 2026-12-23T17:00:16.661Z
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
  createdAt: 2026-12-23T17:00:16.658Z
  why: The common adjustable regulator, read from TI's datasheet SLVS044Z
  verification:
    level: unverified
    stale: false
    history: []
---

# LM317DCYR

LM317 adjustable positive regulator, 1.25 V to 37 V, 1.5 A, SOT-223 with the tab as pin 4 (TI package DCY)

## Known gaps

- Nobody has checked this part or measured one. An AI read the numbers from TI's datasheet and wrote the model.
- TI sells two different chips under this part number, legacy and new (p28). Rows that differ say which chip they mean. The model follows the new one.
- The model is static: it says nothing about ripple rejection, transients, noise, stability or heating. It always looks better than the real part there. The part needs a minimum load (3.5 mA typical, 10 mA at most, at 40 V); the model shows this. With a current source of more than 0.4 A as the load a simulation can start in the current limit and stay there: use a resistor.
- In SOT-223 the heat limits the current long before 1.5 A in most uses; the model doesn't know that. Work it out from the thermal resistance.
- The current-limit curve (fig. 6-16, p11) names other packages, not DCY; the table (p8) doesn't tell packages apart. The model takes the table's numbers and the upper curve between them.
- TI's pin drawing for this package (fig. 5-1, p5) shows the pins in mirrored order. TI's package drawing (p35), land pattern (p36) and both layout examples (p26) agree with each other and with the pads of the KiCad footprint: seen from the top with the tab on the right, pin 1 (ADJUST) is top left, then OUTPUT, then INPUT. Follow those.
- Pin 4 is the tab. It is the output, the same as pin 2: connect both. The footprint must number the tab 4, not 2.
- The footprint is a name in KiCad's own library (`Package_TO_SOT_SMD:SOT-223`), not a file here. TI's drawing DCY0004A (p35) agrees with the name (3 leads at 2.3 mm pitch, tab as pin 4, body 3.3 to 3.7 by 6.3 to 6.7 mm). Pad numbers and positions agree with TI's land pattern (p36); pad sizes differ a little.
- No 3D shape.
