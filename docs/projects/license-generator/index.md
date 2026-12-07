---
title: License Generator
---

# License Generator

Generate open-source license files with a Python command-line tool or a PyQt6 desktop interface. Generation, `--info` and the GUI fetch selected texts from SPDX when available; both interfaces share bundled fallbacks and saved defaults.

**Technologies:** Python, PyQt6, Linux · **Source-declared version:** 1.3.0

[Getting Started](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md) · [Source code](https://github.com/FreetimeMaker/License-Generator)

## Features

- Interactive generation with an output-filename prompt, noninteractive quick mode and original-template inspection.
- Search bundled SPDX IDs and names in the CLI or GUI, detect existing license files, and preview a planned write with `--dry-run`.
- Combine multiple licenses with an explicit `AND` or `OR` relationship; generated drafts start with an `SPDX-License-Identifier` expression.
- Print license text to stdout, copy a Python SPDX header, show a built-in license guide, and export separate license texts to `LICENSES/` with `--reuse`.
- Edit, copy and save in the desktop interface, with the destination shown before saving.
- Share default license and author settings, substitute the copyright holder and year for MIT and the two BSD templates, and protect existing output from accidental replacement.
- Build Debian and RPM packages for Linux.

Git is optional. It provides an author suggestion and a default copyright year, and lets the desktop app detect the repository root. Generation still works offline.

## Supported licenses

Version 1.3.0 bundles 187 offline fallback templates in both interfaces, unchanged from 1.2.0. The original 13 short identifiers still work:

```text
mit             apache-2.0       bsd-2-clause
bsd-3-clause    agpl-3.0         bsl-1.0
cc0-1.0        epl-2.0          gpl-2.0
gpl-3.0        lgpl-2.1         mpl-2.0
unlicense
```

The CLI accepts SPDX identifiers case-insensitively. Unsuffixed identifiers such as `gpl-3.0`, `gfdl-1.3` and `lgpl-3.0` select the corresponding `-only` templates. Specify the full `-or-later` identifier to select that variant when listed. Run `--ls` for the supported IDs, or `--search QUERY` to filter them by ID or name. The bundled SPDX License List v3.29.0 catalog supplies names and deprecation labels. It does not add templates: search covers the same 187 supported IDs.

::: callout warning "Review the generated file"
This tool generates templates, not legal advice or a compliance assessment. Only MIT and BSD receive copyright-holder and year substitutions. Other templates retain their original examples and appendices. Check any additional source-file headers, copyright statements or NOTICE requirements your project needs. Combining templates requires an explicit `AND` (all terms apply) or `OR` (choose one), but it does not check compatibility, grant permission to relicense third-party work, or decide how licenses apply to different components. Read the terms before publishing.
:::

A project name changes only the suggested filename, not the license text. Upstream describes template coverage as the non-deprecated SPDX v3.29.0 entries marked OSI-approved or FSF-libre. Catalog completeness and text equivalence were not independently verified.

## Source review

Rechecked clean local `main` HEAD [`8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc`](https://github.com/FreetimeMaker/License-Generator/tree/8cba4225fabad7d6dc54e1f9b2cbda70c5a9ebcc), tagged `v1.3.0`, unchanged from the previous review. This supersedes the older 1.2.0 notes. The 1.3.0 source adds catalog search, detection, preview and export modes, explicit `AND`/`OR` combinations, and matching GUI actions. Packaging now includes the SPDX catalog; the desktop entry sets `StartupWMClass=license-gen`, and the RPM adds `hicolor-icon-theme`.

This was static inspection only: no application commands, tests, builds, installs, network requests or remote fetches. The local tag and package metadata do not establish current remote HEAD, hosted package availability or live SPDX behavior.
