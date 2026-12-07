# Getting Started

[Project overview](./index.md) · [Troubleshooting](./troubleshooting.md)

## Prerequisites

- **Required for source use:** Python 3.9 or later and the source tree with its `templates/` directory. The CLI uses Python's standard library.
- **Optional:** Git for cloning, suggesting the author from `git config user.name`, deriving the default year, and detecting the GUI's repository save target; PyQt6 and a working graphical session for the GUI. No minimum PyQt6 version is specified in the source.
- **Packaging only:** Linux, make and the distribution's package-build tools; see [Development](./development.md).

Generation, `--info`, `--stdout` and the GUI try SPDX over HTTPS for selected license IDs, then use the bundled text if the request fails or returns invalid text. Author details, project names, and edits stay local. `--ls`, `--search`, `--detect`, `--guide`, `--spdx-header` and `--reuse` use bundled files only; `--dry-run` makes no request and writes nothing, although it reads saved defaults. Generation can therefore use the bundled templates offline.

## First license from source

Clone the repository, then generate a file in a disposable working directory rather than overwriting a project's existing license:

```bash
git clone https://github.com/FreetimeMaker/License-Generator.git
cd License-Generator
python3 license_gen.py --ls
mkdir license-example
python3 license_gen.py -q --license mit --holder "Ada Example" --year 2026 -o license-example/LICENSE
```

Expected: `license-example/LICENSE` contains the MIT text with `Ada Example` and `2026`. No account or API key is needed. The exercise takes only a few minutes with Python, Git and the source already available.

Omit `-q` to use the interactive menu:

```bash
python3 license_gen.py
```

MIT and BSD require a nonempty single-line holder and a four-digit year or ascending year range such as `2024-2026`. Interactive generation asks for a project name and author unless you supply `--project` and `--holder`, then asks for an output filename in 1.3.0; press Enter to keep the suggestion or pass `-o` to skip that prompt. The holder defaults to the saved author, then the Git user name. Unless overridden with `--year`, the CLI uses the earliest root commit's author year in the current Git checkout, or the current year if it cannot determine one.

## Install a Linux package

Look for an appropriate package on [GitHub Releases](https://github.com/FreetimeMaker/License-Generator/releases), or [build it from source](./development.md). From the directory containing the package, use the matching command below. The Debian example uses the filename built by the 1.3.0 Makefile; substitute the actual filename for other versions and for the RPM, whose release suffix depends on the build distribution.

```bash
# Debian or Ubuntu
sudo apt install ./license-gen_1.3.0_all.deb
```

On Fedora, pass the local `.noarch.rpm` path (starting with `./`) to `sudo dnf install`.

Alternatively, configure the signed [Freetime APT repository](../repositories/apt.md) or [DNF/YUM repository](../repositories/dnf-yum.md), verify its key fingerprint, and refresh package metadata before installing:

```bash
# Debian or Ubuntu, after APT repository setup
sudo apt install license-gen

# Fedora, after DNF/YUM repository setup
sudo dnf install license-gen
```

The upstream README and the linked APT guide both document manually editing the source file and scope the repository key with `signed-by`. This source declares version 1.3.0 in the Debian control file, Makefile and RPM spec. The separate repositories guide still records a local snapshot of APT 1.2.0 and RPM 1.2.0-1.fc45; neither the declaration nor that older snapshot establishes live availability or compatibility with every distribution release.

Both package types depend on PyQt6, even if you use only the CLI. The installed commands `license-gen` and `generate-license` invoke the same application:

```bash
generate-license --version
generate-license --ls
generate-license -i mit
generate-license -q --license mit --holder "Ada Example" -o LICENSE
license-gen --gui
```

`-i` / `--info` shows the unpersonalized text from SPDX or the bundled fallback. Release availability and package installation were not tested during the source review.

## Combine and edit licenses

Repeat `--license` in the order you want the texts to appear. In the interactive menu, you can instead enter comma-separated numbers or IDs. Since 1.3.0, interactive mode asks for the relationship when you select more than one license and omit `--combine`; noninteractive modes require `--combine AND` (all terms apply) or `--combine OR` (choose one). The generated document starts with an `SPDX-License-Identifier` expression. Add `--edit` to open the draft in `$VISUAL`, `$EDITOR`, or `vi` before writing:

```bash
python3 license_gen.py -q --license MIT --license Apache-2.0 --combine OR \
  --holder "Ada Example" --edit -o license-example/LICENSE-combined
```

Save and close the editor to continue. `--edit` opens an editor even in quick mode and does not bypass overwrite protection; it is only for CLI generation, not the other modes. The expression records your choice but does not verify compatibility or explain how licenses apply to different components; add that explanation before publishing the draft.

## Search, inspect and export

Search, detection, dry run, SPDX header and guide output work offline. The `--stdout` example also avoids a file write, but it fetches the selected license text from SPDX when available and falls back to the bundled text.

```bash
python3 license_gen.py --search 'apache 2.0'
python3 license_gen.py --detect .
python3 license_gen.py --dry-run --license MIT --project 'My Project'
python3 license_gen.py --stdout --license MIT --holder 'Ada Example'
python3 license_gen.py --spdx-header --license MIT
python3 license_gen.py --guide
```

- `--search` filters the 187 supported IDs and their names from the bundled `templates/spdx-catalog.json`; labels mark deprecated catalog entries, which do not add templates. `--ls` still prints the exact supported IDs.
- `--detect DIRECTORY` checks files named `LICENSE`, `LICENCE` or `COPYING` (with optional separators or suffixes) in that directory and reports exact matches to bundled texts, ignoring line endings and trailing newlines. Personalized or otherwise edited text may read `Unknown license`. Interactive overwrite prompts show the detected value for the target file.
- `--dry-run` prints the SPDX expression, absolute target path and planned action (`Create`, `Replace` with `--force`, or `Leave existing file unchanged`). It does not render, fetch or write, but it does read saved defaults; use `--rc` first if the config is broken.
- `--stdout` prints generated text (including the SPDX expression for combinations) without writing a file. `--spdx-header` prints `# SPDX-License-Identifier: ...` instead of full text, and `--guide` prints a short permissive/copyleft comparison. `--stdout` and `--spdx-header` reject `--output` and `--force`.

For separate license texts:

```bash
python3 license_gen.py --reuse . --license MIT --license Apache-2.0 --combine OR
```

`--reuse DIRECTORY` writes unmodified bundled texts to `DIRECTORY/LICENSES/<SPDX-ID>.txt` and prints a Python header to stdout. It refuses to change a conflicting existing file and cannot be combined with `--output` or `--force`. Add that header and any `SPDX-FileCopyrightText` lines to your own source files; exporting license texts alone does not make a project REUSE-compliant.

## Shared defaults

From an installed package:

```bash
generate-license --sl mit
generate-license --sa "Ada Example"
generate-license --sc
generate-license --rc
```

For source use, replace `generate-license` with `python3 license_gen.py`.

`--sl` saves the license, `--sa` saves the author, `--sc` displays defaults and `--rc` clears them. CLI and GUI share `$XDG_CONFIG_HOME/license-gen/config.json`, or `~/.config/license-gen/config.json` when that environment variable is unset.

## Filenames and overwrite protection

The default output is `LICENSE` in the current directory. Interactive generation now asks `Output filename [...]`; press Enter to keep the suggestion. `--project "My Project"` suggests `LICENSE-My-Project` without changing the text. Use `-o LICENSE` to choose that exact filename even when specifying a project and to skip the filename prompt; quick mode also skips it. Use `--dry-run` to preview the resolved target without writing.

Output parent directories must already exist. Quick mode refuses to replace an existing file unless `--force` is supplied; add that flag only when replacement is intentional. Interactive generation asks for approval before writing and confirms overwrites, now showing the detected license for the target file.

## Desktop interface

Install PyQt6 into the Python environment used to run the source, then launch:

```bash
python3 license_gen.py --gui
```

Linux packages also supply a **License Generator** application-menu entry. Select a template and click **Append license** to add it to the editable draft, or **Replace text** to start over with that template. Version 1.3.0 adds a **Search licenses** field, a **Combine licenses…** action that asks for comma-separated IDs and an explicit `AND`/`OR` choice, a **License guide** dialog and **Copy SPDX header**. Copy and save use the text as edited. While an explicit combination is active, **Append license** directs you back to **Combine licenses…**; if you edit the expression in the draft by hand, update any copied header to match.

Choose an existing **Save folder** and check **Target** before saving. If Git detects a working tree, the app locks the filename and targets `LICENSE` at the repository root, even when you choose a subfolder. Outside a detected working tree, the project name suggests an editable filename. The year defaults from the save folder's Git history or the current year; you can edit it. The app asks before overwriting an existing file and shows the detected license in that prompt.

`--gui` uses saved defaults and accepts `--project`; the CLI's `--license`, `--holder`, `--year`, `--output` and `--force` values are not forwarded into GUI controls. It is a mutually exclusive mode, so do not combine it with `--edit` or the print/inspect modes. Configure values in the interface instead.
