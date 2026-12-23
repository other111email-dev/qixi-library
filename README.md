# Qixi shared parts library

Parts for [Qixi](https://github.com/other111email-dev/qixi), the open-source schematic, board and mechanical design tools: symbols, 3D shapes, datasheet numbers and simulation models, each with a record of where its numbers came from.

**Early days.** There are three parts, all made by an AI and **not checked by a person**. The records say "model not reported" because the AI model's name was not saved at the time. Read a part's "Known gaps" before you rely on it.

| Part | What it is |
|---|---|
| [GL55-GL56](parts/GL55-GL56/README.md) | Light-dependent resistors, 13 types, 5 mm (Senba) |
| [TPS-24-360W](parts/TPS-24-360W/README.md) | 24 V 360 W solar panel (Tycon Systems) |
| [ZHO-0420S-05A4.5](parts/ZHO-0420S-05A4.5/README.md) | 5 V push solenoid (Zonhen, SparkFun ROB-11015) |

## Use a part

Copy its folder into `libraries/parts/` of your Qixi folder. Getting parts from inside Qixi is planned.

## Add or fix a part

Open a pull request. Every part needs:

- where each number came from (datasheet page, measurement), with estimates marked as estimates;
- no makers' PDFs: link to them instead;
- only work you may give away. Symbols and footprints copied from KiCad's libraries can't go here, because their licence (CC-BY-SA 4.0) isn't CC0;
- nothing private: names, file paths, employer's work.

## Licence

[CC0 1.0](LICENSE): use the parts for anything, no conditions, no warranty. Product names belong to their makers.
