# Development

[Project overview](./index.md) · [Getting Started](./getting-started.md)

## Source layout

- `license_gen.py` — Argument parsing, SPDX retrieval and fallback, draft editing, Git lookup, settings and protected writes; in 1.3.0 also catalog search, license detection, dry-run previews, stdout/header/guide modes, `AND`/`OR` expressions and `LICENSES/` export.
- `license_gui.py` — PyQt6 draft editor, clipboard, save-target selection and shared-default controls; in 1.3.0 also license filtering, **Combine licenses…**, **License guide** and **Copy SPDX header**. The app now matches the desktop entry's window class and falls back to the bundled icon if the theme lacks one.
- `templates/` — 187 bundled fallback texts (unchanged from 1.2.0) plus `spdx-catalog.json`, the new SPDX v3.29.0 name/deprecation catalog used by search in version 1.3.0. It contains 740 license entries locally counted and does not replace the fallback texts.
- `test_license_gen.py` — Standard-library unit tests, extended for combinations, the interactive filename prompt, stdout/header/guide output, catalog detection/REUSE export and dry-run behavior.
- `Makefile` — Tests, filesystem staging and Debian/RPM packaging; staging and uninstall now include `templates/spdx-catalog.json`.
- `license-gen.spec` — RPM package metadata and installation instructions; 1.3.0 adds a `hicolor-icon-theme` runtime requirement.
- `license-gen.desktop` and `license-gen.png` — Linux application-menu entry and app icon; the desktop entry adds `StartupWMClass=license-gen`.
- `package.json`, `package-lock.json`, `.prettierrc`, `.prettierignore` and `lefthook.yml` — New contributor-only npm/Prettier and pre-commit tooling in 1.3.0, not application runtime dependencies.

The CLI works without PyQt6 unless the GUI is requested. Do not make CLI-only paths depend on a Qt installation.

## Run tests

From the source repository root:

```bash
python3 -m unittest -v
```

On Linux, `make test` runs the same suite. The inspected tests cover template rendering, validation, config persistence/reset, output protection, SPDX response validation and caching, combined drafts with an editor, the Git-derived year, the 1.3.0 interactive output-filename prompt, stdout/header/guide output, catalog-based detection and REUSE export, and a dry run that neither writes nor fetches. Tests require `--combine` for multiple licenses in noninteractive modes. They are not GUI or package-install integration tests, and the added npm/Prettier tooling is not part of this suite. These commands describe the project's test entry points; the application suite was not executed for this documentation review.

## Build Linux packages

Debian or Ubuntu:

```bash
sudo apt install make dpkg
make deb AUTO_INSTALL_DEPS=0
```

Fedora:

```bash
sudo dnf install make rpm-build
make rpm AUTO_INSTALL_DEPS=0
```

The recipes require Linux/Unix command-line tools. By default, they may invoke `apt-get` or `dnf` (using `sudo` when needed) to install a missing package-build tool. The commands above disable that automatic installation. They generate the final `.deb` or `.rpm` in the repository root and place intermediate files under `rpmbuild/` by default. If Debian staging on a Windows-mounted WSL drive produces permission errors, the documented workaround is:

```bash
make deb DEB_WORK=/tmp
```

This changes staging and temporary work, not the final artifact location. The workaround was not exercised during this review.

At the reviewed HEAD, `Makefile` declares `VERSION := 1.3.0`, the Debian control template is `license-gen_1.3.0_all/DEBIAN/control` with `Version: 1.3.0` and `Depends: python3 (>= 3.9), python3-pyqt6`, and the RPM spec takes its version from the Makefile and additionally requires `hicolor-icon-theme`. Declared metadata is not evidence that a 1.3.0 package was built, signed or published.

## Install from source

From the source checkout on Linux, use `sudo make install` for the default `/usr/local` prefix and `sudo make uninstall` to remove it. For a user-local installation, use `make install PREFIX="$HOME/.local"`, ensure `$HOME/.local/bin` is on `PATH`, and use `make uninstall PREFIX="$HOME/.local"` to remove it.

Both targets honor `DESTDIR`, and uninstall leaves user settings in place. The wrapper invokes `/usr/bin/python3`; direct installation does not install Python 3.9+ or PyQt6 for that interpreter. Since 1.3.0, both staging and uninstall include `templates/spdx-catalog.json`, so uninstalling with an older checkout may leave that file behind.

## Installed files

`make stage DESTDIR=...` uses `/usr` by default for package staging and produces:

- `/usr/share/license-gen/` — Python modules, templates and the GUI window icon.
- `/usr/share/license-gen/templates/spdx-catalog.json` — New bundled license-name/deprecation catalog used by search.
- `/usr/share/icons/hicolor/128x128/apps/license-gen.png` — Application-menu icon.
- `/usr/bin/license-gen` — Wrapper invoking `/usr/bin/python3 -E -B`.
- `/usr/bin/generate-license` — Alias symlink.
- `/usr/share/applications/license-gen.desktop` — GUI launcher.

Built Debian packages use architecture `all`; RPM packages use `noarch`. Neither the staging rules nor the metadata in this section proves that a package was built or published.
