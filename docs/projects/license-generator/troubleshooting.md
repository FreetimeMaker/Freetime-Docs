# Troubleshooting

[Project overview](./index.md) · [Getting Started](./getting-started.md)

## Command not found

**Symptom:** `generate-license` or `license-gen` is unavailable.

**Check:** Was a Linux package installed, or did you only clone the repository?

**Expected:** Packages install both commands. A source checkout does not add them to PATH.

**Fix:** Run `python3 license_gen.py` from the checkout, or install the package for your distribution.

## GUI does not start

**Symptom:** `--gui` reports a missing PyQt6 dependency or a Qt/display error.

**Check:** Confirm PyQt6 is installed for the same Python interpreter and that a graphical session is available.

**Expected:** CLI-only source use does not require Qt; the GUI does.

**Fix:** Install the appropriate PyQt6 package in the active environment. For packaged use, check the package manager's `python3-pyqt6` dependency. Investigate display/plugin errors separately; the application does not catch every Qt startup failure.

## Existing LICENSE is not replaced

**Symptom:** Quick mode returns exit code `1` without changing the file.

**Check:** Inspect the destination before retrying.

**Expected:** Existing-file protection is intentional. Quick mode cannot ask for overwrite approval.

**Fix:** Choose a new `--output` path, or use `--force` only after deciding that replacement is safe. Interactive generation asks for final write approval even with `--force` and now shows the detected license for the target file.

## Invalid holder, year or license identifier

**Symptom:** Generation reports invalid input.

**Check:** Use `--ls`; verify MIT/BSD holder and year values.

**Expected:** The holder must be nonempty and single-line. A year is four ASCII digits or an ascending `YYYY-YYYY` range. Other templates do not substitute holder/year fields.

**Fix:** Pass a valid `--holder` and `--year`, or correct saved defaults. The CLI supports `--ls`, not `--list`; `--search` can filter those IDs by name. For a copyleft license, use the exact variant listed by `--ls`; unsuffixed aliases such as `gpl-3.0` select `-only`, not `-or-later`. Multiple licenses also need `--combine AND|OR` in noninteractive modes. See [Supported licenses](./index.md#license-generator-supported-licenses).

## Saved settings prevent startup

**Symptom:** Commands that read defaults fail on malformed JSON or invalid config structure.

**Check:** Inspect `$XDG_CONFIG_HOME/license-gen/config.json`, or `~/.config/license-gen/config.json` when the variable is unset. The file must be a JSON object with string values.

**Expected:** CLI and GUI use the same settings file; an invalid one can affect both.

**Fix:** Back up needed settings, then run `python3 license_gen.py --rc` or the installed command with `--rc`. Reset runs before config loading, so it can remove a broken file. `--ls`, `--info`, `--search`, `--detect` and `--guide` also bypass loading defaults; `--dry-run`, `--stdout`, `--spdx-header` and `--reuse` read them, so a broken config can still stop those modes.

## Output cannot be saved or the name is unexpected

**Symptom:** A file write fails, or generation suggests `LICENSE-My-Project` instead of `LICENSE`.

**Check:** Verify the current directory, parent-directory existence, permissions and `--project` value.

**Expected:** Project names are sanitized for the suggested filename only. Explicit output paths are not sanitized, and parent directories are not created automatically. The CLI does not itself expand `~` in an output path.

**Fix:** Create the parent directory and use `-o` with the intended path; use `-o LICENSE` to override a project-derived filename.

## GUI targets LICENSE at the repository root

**Check:** Read **Target** before saving. If the selected folder is inside a detected Git working tree, the filename field is locked and the app targets `LICENSE` at the root.

**Fix:** To save to a different path inside the repository, use CLI generation with `-o`. In the GUI, select a folder outside the working tree to edit the filename. The GUI still asks before replacing an existing file.

## SPDX text is unavailable or differs from the bundled copy

**Expected:** Generation, `--info`, `--stdout` and GUI template/combine rendering try SPDX first and fall back to bundled text on a failed request or invalid response. Outcomes are cached for the running process. `--ls`, `--search`, `--detect`, `--guide`, `--spdx-header`, `--reuse` and `--dry-run` make no SPDX request.

**Fix:** If connectivity returns after the GUI loaded a fallback, restart it to retry. Review the resulting text before publishing. `--reuse` and `--detect` use bundled texts by design, so a network retry will not change their results.

## GUI ignores CLI generation fields

**Symptom:** A GUI launched with `--holder`, `--license` or `--output` does not show those values.

**Check:** Distinguish CLI generation options from GUI startup behavior.

**Expected:** GUI startup uses saved defaults and the optional project name, not the full set of CLI generation fields. The 1.3.0 print/inspect modes and `--edit` are mutually exclusive with `--gui`.

**Fix:** Set the values in the GUI or use quick/interactive CLI generation instead.

## Debian build fails on WSL file permissions

**Symptom:** `dpkg-deb` rejects staging permissions on a Windows-mounted drive.

**Check:** Confirm where the build work directory resides.

**Expected:** The README documents Linux-filesystem staging for this case.

**Fix:** Try `make deb DEB_WORK=/tmp`. See [Development](./development.md) for build dependencies and output locations; this workaround was source-reviewed, not tested here.

## Multiple licenses fail with an AND/OR error

**Symptom:** Generation stops with `Multiple licenses require AND (all apply) or OR (choose one).`

**Check:** Count the `--license` values and look for `--combine`.

**Expected:** Since 1.3.0, `--combine AND|OR` is required for multiple licenses in quick, stdout, header, dry-run and reuse modes. Interactive mode asks for the relationship when you omit `--combine`. Duplicate IDs are collapsed, and the generated document starts with an `SPDX-License-Identifier` expression.

**Fix:** Add `--combine AND` when all terms apply, or `--combine OR` when the user chooses one. The expression does not assess compatibility or explain how licenses apply to different components.

## Search returns no matches or unexpected labels

**Symptom:** `--search` or the GUI's **Search licenses** field finds nothing, or a label says `[deprecated]`.

**Check:** Search with an SPDX ID or a name from the bundled catalog, and compare with `--ls`.

**Expected:** Search filters only the 187 supported IDs and their catalog names; the remaining catalog entries are not added as templates. Deprecated entries can be labeled but are not separately supported. All query words must match, case-insensitively.

**Fix:** Use an exact supported ID from `--ls`, or a shorter query. No network request is made; a missing `templates/spdx-catalog.json` is an error, not a silent fallback.

## Detected license is Unknown

**Symptom:** `--detect DIRECTORY` or an overwrite prompt reports `Unknown license` for a file you believe contains a known license.

**Check:** Compare the file with the exact bundled template and its filename.

**Expected:** Detection matches only bundled texts, ignoring line endings and trailing newlines. It looks at files named `LICENSE`, `LICENCE` or `COPYING` with optional separators or suffixes in the given directory, not recursively. Personalized MIT/BSD text, modified terms and non-UTF-8 files will not match.

**Fix:** Leave the file unchanged if the difference is intentional; otherwise use `--ls`, `--info` or a freshly generated text to compare. Detection is informational and does not validate legal compliance.

## Dry run or reuse export does not write what you expect

**Symptom:** `--dry-run` reports no write, or `--reuse` refuses to create files.

**Check:** Read the reported absolute target path, planned action and existing `LICENSES/` files.

**Expected:** `--dry-run` prints `Create`, `Replace` (with `--force`) or `Leave existing file unchanged`; it never renders, fetches or writes. `--reuse DIRECTORY` writes unmodified bundled texts to `LICENSES/<SPDX-ID>.txt` and prints a Python header. It refuses to change a conflicting file, rejects `--output` and `--force`, and does not add headers to your source files.

**Fix:** Use `--force` with `--dry-run` only when you intend replacement, and resolve or remove a conflicting exported file before retrying. Add the printed header and any `SPDX-FileCopyrightText` lines to source files yourself; exporting texts alone is not REUSE compliance.

## Interactive output filename prompt

**Symptom:** Interactive generation waits for `Output filename [...]` where earlier versions went straight to write approval.

**Check:** This is the 1.3.0 prompt that appears before the final write confirmation.

**Expected:** Press Enter to keep the suggested name, type a new filename, or pass `-o` to skip the prompt. Noninteractive modes also skip it.

**Fix:** Supply `-o` for scripts and noninteractive use. Parent directories are still not created automatically.

## GUI combination or copied header is stale

**Symptom:** **Append license** reports that an explicit combination is active, or a copied Python header no longer matches the draft you edited.

**Check:** Distinguish a template from a **Combine licenses…** draft, and inspect the draft's `SPDX-License-Identifier` line.

**Expected:** **Combine licenses…** needs at least two distinct IDs and an `AND`/`OR` choice, replaces a modified draft only after confirmation, and blocks **Append license** while that combination is active. **Copy SPDX header** copies the combination's expression, or the selected template when no combination is active. Manual edits to the expression are not propagated back to a previously copied header.

**Fix:** Use **Combine licenses…** to rebuild the draft, then copy the header again. Verify the expression before publishing.

## Exit codes

- `0` — Success, or declining the final interactive write.
- `1` — Declining an existing-file overwrite, including quick mode without `--force`.
- `2` — Handled validation or I/O error.
- `130` — End-of-input or keyboard cancellation.
