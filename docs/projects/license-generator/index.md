---
title: License Generator
---

# License Generator

Generate open-source license files with a Python command-line tool or a PyQt6 desktop interface. Generation, `--info` and the GUI fetch selected texts from SPDX when available; both share bundled fallbacks and saved defaults. Version 1.3.0 also adds local catalog search, license detection, dry-run previews and separate license-text exports.

**Technologies:** Python, PyQt6, Linux · **Source-declared version:** 1.3.0

[Getting Started](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md) · [Source code](https://github.com/FreetimeMaker/License-Generator)

## Features

- Interactive generation (now with an output-filename prompt), noninteractive quick mode and original-template inspection.
- Search bundled SPDX IDs and names in the CLI or GUI, detect existing license files, and preview a planned write with `--dry-run`.
- Combine multiple licenses with an explicit `AND` or `OR` relationship; generated drafts start with an `SPDX-License-Identifier` expression.
- Print license text to stdout, copy a Python SPDX header, show a built-in license guide, and export separate texts to `LICENSES/` with `--reuse`.
- Edit, copy and save in the desktop interface, with the destination shown before saving.
- Shared default license and author settings.
- Copyright-holder and year substitution for MIT and the two BSD licenses.
- Optional project-specific output filenames and explicit overwrite protection.
- Debian and RPM packaging for Linux.

Git is optional. It provides an author suggestion and a default copyright year, and lets the desktop app detect the repository root. Generation still works offline.

## Supported licenses

Version 1.3.0 still bundles 187 offline fallback templates in both the CLI and GUI; the count did not change from 1.2.0. The original 13 short identifiers still work:

```text
mit             apache-2.0       bsd-2-clause
bsd-3-clause    agpl-3.0         bsl-1.0
cc0-1.0         epl-2.0          gpl-2.0
gpl-3.0         lgpl-2.1         mpl-2.0
unlicense
```

The CLI accepts SPDX identifiers case-insensitively. Unsuffixed identifiers such as `gpl-3.0`, `gfdl-1.3` and `lgpl-3.0` select the corresponding `-only` templates. Specify the full `-or-later` identifier to select that variant when listed. Run `--ls` for the supported IDs; 1.3.0 adds `--search QUERY` to filter supported IDs and their catalog names. The new bundled file `templates/spdx-catalog.json` describes SPDX License List v3.29.0 (740 license entries locally counted, 32 marked deprecated) and supplies names and deprecation labels for search. It does not add templates: search covers the same 187 supported IDs, and deprecated IDs are not separate templates.

::: callout warning "Review the generated file"
This tool generates templates, not legal advice or a compliance assessment. Only MIT and BSD receive copyright-holder and year substitutions. Other templates retain their original examples and appendices. Check any additional source-file headers, copyright statements or NOTICE requirements your project needs. Combining templates requires an explicit `AND` (all terms apply) or `OR` (choose one) and writes the corresponding `SPDX-License-Identifier` expression into the draft, but it does not check compatibility, grant permission to relicense third-party work, or decide how licenses apply to different components. Read the terms before publishing.
:::

A project name changes only the suggested filename, not the license text. The upstream changelog describes the expanded catalog as covering non-deprecated SPDX License List v3.29.0 entries marked OSI-approved or FSF-libre. Catalog completeness and text equivalence were not independently verified, and no live SPDX request was made for this source review.

## Source review

Last checked against local source: **2026-11-30** (current review; local HEAD [`8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc`](https://github.com/FreetimeMaker/License-Generator/tree/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc)).

**Current review, 2026-11-30:** Static, read-only review of all four documentation pages at clean local HEAD [`8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc`](https://github.com/FreetimeMaker/License-Generator/tree/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc). `git status --porcelain` was empty and the configured origin is `https://github.com/FreetimeMaker/License-Generator.git`. Checked CLI option parsing and output modes, GUI search/combine/header behavior, the 187 template texts and new bundled `spdx-catalog.json`, test definitions, Makefile, Debian and RPM metadata, desktop entry and changelog.

The full tracked diff from the previously documented pin [`68963060d44216649b46a597c6bea616623f6e1b`](https://github.com/FreetimeMaker/License-Generator/tree/68963060d44216649b46a597c6bea616623f6e1b) to this HEAD changes 18 files: the source-declared version moves from 1.2.0 to 1.3.0; new CLI modes (`--search`, `--detect`, `--dry-run`, `--stdout`, `--spdx-header`, `--guide`, `--reuse`) and `--combine` are added; the GUI gains search, combine and header actions; `templates/spdx-catalog.json`, npm/lefthook contributor tooling and tests are added; packaging metadata, the desktop entry's `StartupWMClass` and README/changelog are updated. Template and command-wrapper behavior otherwise remains as previously documented. The earlier "version 1.2.0 still applies" statement is superseded by this review. Pinned evidence at HEAD:

- [`license_gen.py`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/license_gen.py)
- [`license_gui.py`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/license_gui.py)
- [`templates/spdx-catalog.json`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/templates/spdx-catalog.json)
- [`test_license_gen.py`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/test_license_gen.py)
- [`Makefile`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/Makefile)
- [`license-gen_1.3.0_all/DEBIAN/control`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/license-gen_1.3.0_all/DEBIAN/control)
- [`license-gen.spec`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/license-gen.spec)
- [`license-gen.desktop`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/license-gen.desktop)
- [`README.md`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/README.md) and [`CHANGELOG.md`](https://github.com/FreetimeMaker/License-Generator/blob/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc/CHANGELOG.md)

**Superseded review, 2026-11-30:** Static, read-only review against clean local HEAD [`68963060d44216649b46a597c6bea616623f6e1b`](https://github.com/FreetimeMaker/License-Generator/tree/68963060d44216649b46a597c6bea616623f6e1b). Checked CLI text fetching, validation and options, GUI target handling, the 187 template files, Makefile, RPM spec, Debian control file and changelog. The full tracked diff from `8f87bad` changes only `README.md`: APT setup now separates key installation, manual source-file editing and package installation. At that pin, application code, templates, tests and packaging were unchanged and version 1.2.0 applied; those statements are historical and no longer describe the current pin above.

**Previous review, 2026-11-27:** Static delta review in a clean temporary clone covering SPDX fetching and fallback, multi-license editing, Git-derived defaults and GUI save targets, version and packaging changes, and related test definitions. The following links retain that historical review's pinned evidence.

Inspected revision: [`8f87bad5ef8a6be2308d3b501b18df6caeacb4f2`](https://github.com/FreetimeMaker/License-Generator/tree/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2) (`v1.2.0`), compared with the previously documented revision `5363c352e37da599ee0a9a91a3b4b57b19d51c99`.

- [`license_gen.py`](https://github.com/FreetimeMaker/License-Generator/blob/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2/license_gen.py)
- [`license_gui.py`](https://github.com/FreetimeMaker/License-Generator/blob/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2/license_gui.py)
- [`templates/`](https://github.com/FreetimeMaker/License-Generator/tree/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2/templates)
- [`Makefile`](https://github.com/FreetimeMaker/License-Generator/blob/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2/Makefile)
- [`test_license_gen.py`](https://github.com/FreetimeMaker/License-Generator/blob/8f87bad5ef8a6be2308d3b501b18df6caeacb4f2/test_license_gen.py)

The changelog at this HEAD records 1.0.0 on 2026-11-24, 1.1.0 on 2026-11-25, 1.2.0 on 2026-11-27 and 1.3.0 on 2026-11-30; these are source declarations, not independently verified release dates.

This is a static source review, not a successful application test, GUI launch, build, package installation or verification of published downloads. No application commands, network requests or downloads were run. Local HEAD was inspected without fetching remotes; it is not proof of the current remote HEAD or deployed revision, and hosted package availability and live SPDX behavior were not verified.
