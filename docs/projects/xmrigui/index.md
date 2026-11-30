---
title: XMRiGUI
---

# XMRiGUI

XMRiGUI is a Linux desktop frontend for [XMRig](https://github.com/xmrig/xmrig), built with Python and PyQt6. It manages miner processes and displays their output; XMRig does the mining.

[Getting Started](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md) · [Source code](https://github.com/FreetimeMaker/XMRiGUI-Linux)

## Profiles and monitoring

- Configure up to three named profiles. Copying a profile into another slot requires confirmation and does not start the destination miner.
- View hashrate, accepted and rejected shares, and session statistics based on miner output. These are not profitability estimates.
- Use the tray controls where supported by the desktop session. Opening the application normally does not resume mining.
- Enable automatic restart per profile if desired. It is off by default and retries unexpected process exits up to five times, with delays of 2, 4, 8, 16 and 32 seconds. A manual stop cancels pending retries.
- Set an optional donation mining time for Monero profiles. A non-zero percentage splits each one-hour mining cycle between your profile and the project donation address on the same pool; the saved wallet is unchanged. It is separate from XMRig's developer donation level and requires Monero with no custom or default arguments.
- Inspect binary and runtime diagnostics and export recent logs. Redaction is best-effort; review exports before sharing them.

Mining can use substantial CPU or GPU resources, electricity and cooling capacity. Run it only on systems where you have permission, and stop if the machine becomes unstable or overheats.

## Source review

### Version declarations

At the 2026-11-30 pin, the source declares **2.2.0**: the Makefile `package` variable is `xmrigui_2.2.0_amd64`, `xmrigui_2.2.0_amd64/DEBIAN/control` has `Version: 2.2.0`, `xmrigui.spec` has `Version: 2.2.0`, and the window title is `XMRiGUI v2.2.0`. The Debian control file uses the lowercase package name `xmrigui`. This is a local source declaration only: it does not show that a 2.2.0 package is published, indexed, downloadable or installed. The [APT](../repositories/apt.md) and [DNF/YUM](../repositories/dnf-yum.md) guides retain their own checked-in index evidence; indexed versions there remain separate from source metadata.

### 2026-11-30 review

Reviewed the clean local checkout at full HEAD [`d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b`](https://github.com/FreetimeMaker/XMRiGUI-Linux/tree/d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b), with origin `https://github.com/FreetimeMaker/XMRiGUI-Linux.git` and empty `git status --porcelain`. Read `xmrigui.py`, `mining_tools.py`, `miner_installer.py`, `Makefile`, `README.md`, `changelog.md`, `package.json`, `xmrigui.spec`, the Debian control file, tests and the new formatting hook configuration. Compared the full tracked delta from the earlier pin [`7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570`](https://github.com/FreetimeMaker/XMRiGUI-Linux/tree/7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570):

- Build metadata moved from 2.1.0 to 2.2.0, including the Debian package directory rename from `xmrigui_2.1.0_amd64` to `xmrigui_2.2.0_amd64` and removal of the checked-in 2.1.0 payload.
- Mining starts now check GitHub for the latest stable Linux x86-64 XMRig release, download and verify missing versions into the per-user release cache, reuse cached binaries, and fall back to local executables if the check fails. The manual **Download official XMRig…** button is removed.
- Added an optional donation mining time percentage for Monero profiles, a new `donation_percent` setting, and validation that rejects non-zero values for non-Monero, custom-argument or default-argument profiles.
- Raised the declared Python floor to 3.10 and added npm dev tooling (`package.json`, `package-lock.json`, `.prettierrc`, `.prettierignore`, `lefthook.yml`).

Scope and limits: static, read-only inspection of local files and Git history only. No builds, tests, miner or GUI launches, installs, downloads, network access or remote fetches were performed. Local HEAD is not proof of the current remote HEAD, a published release, artifact availability or deployed state.

### Earlier review (superseded)

Reviewed the clean local checkout at [`7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570`](https://github.com/FreetimeMaker/XMRiGUI-Linux/tree/7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570), including `xmrigui.py`, `mining_tools.py`, `miner_installer.py`, `Makefile`, the package metadata and test files. No miner, GUI, app tests or package installations were run for that review. That pin's build metadata declared **2.1.0**; its Python 3.9 guidance and manual **Download official XMRig…** flow are superseded by the 2026-11-30 review above.
