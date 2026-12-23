# Qixi shared parts library

Parts for [Qixi](https://github.com/other111email-dev/qixi), the open-source schematic, board and mechanical design tools: symbols, 3D shapes, datasheet numbers and simulation models, each with a record of where its numbers came from.

**Early days.** There are three parts, all made by an AI and **not checked by a person**. The records say "model not reported" because the AI model's name was not saved at the time. Read a part's "Known gaps" before you rely on it.

| Part | What it is |
|---|---|
| [GL55-GL56](parts/GL55-GL56/README.md) | Light-dependent resistors, 13 types, 5 mm (Senba) |
| [TPS-24-360W](parts/TPS-24-360W/README.md) | 24 V 360 W solar panel (Tycon Systems) |
| [ZHO-0420S-05A4.5](parts/ZHO-0420S-05A4.5/README.md) | 5 V push solenoid (Zonhen, SparkFun ROB-11015) |

## Use a part

Make a folder `libraries/shared/` in your Qixi folder and copy the contents of [parts/](parts/) into it. Getting parts from inside Qixi is planned.

## Add or fix a part

Open a pull request; [CONTRIBUTING.md](CONTRIBUTING.md) says what a part needs. In short: every number has a source, nothing is guessed, no makers' PDFs or vendor models, nothing from KiCad's libraries, and it's yours to give away.

Every pull request is checked automatically and then read by a person. The check runs each part's simulations; failing ones are allowed, but they must be shown.

## Licence

[CC0 1.0](LICENSE): use the parts and the checking tools for anything, no conditions, no warranty. Product names belong to their makers. Nothing here comes from a third party under another licence.

The format is version 0.x and will change; the parts will be converted with it.
