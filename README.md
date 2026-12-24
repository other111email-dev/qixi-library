# Qixi shared parts library

Parts for [Qixi](https://github.com/other111email-dev/qixi), the open-source schematic, board and mechanical design tools: symbols, 3D shapes, datasheet numbers and simulation models, each with a record of where its numbers came from.

**Early days.** There are 27 parts, all made by an AI from the makers' datasheets and **not checked by a person**. Nobody has measured any of them. Read a part's "Known gaps" before you rely on it.

| Part | What it is |
|---|---|
| [1N4007](parts/1N4007/README.md) | General-purpose rectifier, 1000 V, 1 A, DO-41 (Vishay 1N4007-E3/54) |
| [1N4148](parts/1N4148/README.md) | Small-signal fast switching diode, 75 V, 300 mA, DO-35 (Vishay 1N4148-TAP) |
| [2N3904](parts/2N3904/README.md) | NPN general-purpose transistor, 40 V, 200 mA, TO-92 (onsemi 2N3904BU) |
| [2N3906](parts/2N3906/README.md) | PNP general-purpose transistor, 40 V, 200 mA, TO-92 (onsemi 2N3906BU) |
| [2N7002](parts/2N7002/README.md) | N-channel MOSFET, 60 V, 115 mA, SOT-23 (onsemi 2N7002) |
| [AMS1117-3.3](parts/AMS1117-3.3/README.md) | 3.3 V low-dropout linear regulator, 1 A, SOT-223 |
| [AO3400A](parts/AO3400A/README.md) | N-channel MOSFET, 30 V, 5.7 A, SOT-23 (Alpha & Omega Semiconductor) |
| [AO3401A](parts/AO3401A/README.md) | P-channel MOSFET, -30 V, -4.0 A, SOT-23 (Alpha & Omega Semiconductor) |
| [BSS138](parts/BSS138/README.md) | N-channel logic-level MOSFET, 50 V, 0.22 A, SOT-23-3 (onsemi) |
| [GL55-GL56](parts/GL55-GL56/README.md) | Senba GL55 / GL56 series 5 mm CdS light-dependent resistors (13 parts), 150 V, 90-100 mW |
| [L7805CDT-TR](parts/L7805CDT-TR/README.md) | 5 V positive linear regulator, up to 1.5 A, DPAK (TO-252) |
| [LM2596S-ADJ](parts/LM2596S-ADJ/README.md) | Step-down switching regulator, adjustable output, 3 A, 150 kHz, 4.5 V to 40 V in, TO-263-5 (Texas Instruments) |
| [LM317DCYR](parts/LM317DCYR/README.md) | LM317 adjustable positive regulator, 1.25 V to 37 V, 1.5 A, SOT-223 with the tab as pin 4 (TI package DCY) |
| [LM324DR](parts/LM324DR/README.md) | LM324 quad op amp, single supply 3 V to 30 V, 1.2 MHz, 0 to 70 °C, SOIC-14 (TI package D) |
| [LM339DR](parts/LM339DR/README.md) | LM339 quad comparator, open-collector outputs, 2 V to 30 V, 0 to 70 °C, SOIC-14 (TI package D) |
| [LM358DR](parts/LM358DR/README.md) | LM358 dual op amp, single supply 3 V to 30 V, 0.7 MHz, 0 to 70 °C, SOIC-8 (TI package D) |
| [LM393DR](parts/LM393DR/README.md) | LM393 dual comparator, open-collector outputs, 2 V to 30 V, 0 to 70 °C, SOIC-8 (TI package D) |
| [MCP6002-I-SN](parts/MCP6002-I-SN/README.md) | Dual low-power rail-to-rail op amp, 1 MHz, 1.8 to 6 V supply, -40 to 85 °C, SOIC-8 |
| [NE555DR](parts/NE555DR/README.md) | NE555 precision timer, 4.5 V to 16 V, 200 mA output, 0 to 70 °C, SOIC-8 (TI package D) |
| [SN74HC14DR](parts/SN74HC14DR/README.md) | Six inverters with Schmitt-trigger inputs, 2 V to 6 V, SOIC-14 (Texas Instruments) |
| [SN74HC595DR](parts/SN74HC595DR/README.md) | 8-bit shift register with output register and 3-state outputs, 2 V to 6 V, SOIC-16 (Texas Instruments) |
| [SS14](parts/SS14/README.md) | Schottky rectifier, 40 V, 1 A, SMA (Vishay SS14-E3/61T) |
| [TL072CDR](parts/TL072CDR/README.md) | Dual low-noise FET-input op amp, 5.25 MHz, 20 V/µs, 4.5 to 40 V supply, 0 to 70 °C, SOIC-8 (D) |
| [TL431BIDBZR](parts/TL431BIDBZR/README.md) | Adjustable precision shunt regulator, 2.495 V reference, 0.5 %, -40 to 85 °C, SOT-23-3 (DBZ) |
| [TPS-24-360W](parts/TPS-24-360W/README.md) | 24 V 360 W 72-cell monocrystalline solar panel, 1956 x 990 x 40 mm, MC-4 leads |
| [ULN2003ADR](parts/ULN2003ADR/README.md) | Seven Darlington low-side switches with clamp diodes, 50 V, 500 mA peak each, 2.7 kΩ inputs for 5 V logic, SOIC-16 (D) |
| [ZHO-0420S-05A4.5](parts/ZHO-0420S-05A4.5/README.md) | 5 V 1.1 A push solenoid, 4.5 ohm, 4.5 mm stroke, open frame 12 x 11 x 20 mm, PH2.0 lead (SparkFun ROB-11015) |

## Use a part

In Qixi 0.2.0-beta.2 or newer, open the Library view in Zhinü and click **Get shared parts**. It shows what's there, downloads only when you say so, and never overwrites a part you edited.

Or by hand: make a folder `libraries/shared/` in your Qixi folder and copy the contents of [parts/](parts/) into it.

## Add or fix a part

Open a pull request; [CONTRIBUTING.md](CONTRIBUTING.md) says what a part needs. In short: every number has a source, nothing is guessed, no makers' PDFs or vendor models, nothing from KiCad's libraries, and it's yours to give away.

Every pull request is checked automatically and then read by a person. The check runs each part's simulations; failing ones are allowed, but they must be shown.

## Licence

[CC0 1.0](LICENSE): use the parts and the checking tools for anything, no conditions, no warranty. Product names belong to their makers. Nothing here comes from a third party under another licence.

The format is version 0.x and will change; the parts will be converted with it.
