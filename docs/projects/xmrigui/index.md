---
title: XMRiGUI
---

# XMRiGUI

XMRiGUI is a desktop frontend for [XMRig](https://github.com/xmrig/xmrig). It manages miner processes and displays their output; XMRig does the mining. The Linux app uses Python and PyQt6; the native Windows port uses C# and WinUI 3.

**Linux:** [Getting Started](./getting-started.md) · [Development](./development.md) · [Troubleshooting](./troubleshooting.md) · [Source code](https://github.com/FreetimeMaker/XMRiGUI-Linux)

**Windows:** [XMRiGUI for Windows](./windows.md) — native installation, build and usage instructions.

## Profiles and monitoring on Linux

- Configure up to three named profiles. Copying a profile into another slot requires confirmation and does not start the destination miner.
- View hashrate, accepted and rejected shares, and session statistics based on miner output. These are not profitability estimates.
- Use the tray controls where supported by the desktop session. Opening the application normally does not resume mining.
- Enable automatic restart per profile if desired. It is off by default and retries unexpected process exits up to five times, with delays of 2, 4, 8, 16 and 32 seconds. A manual stop cancels pending retries.
- Set an optional donation mining time for Monero profiles. A non-zero percentage splits each one-hour mining cycle between your profile and the project donation address on the same pool; the saved wallet is unchanged. It is separate from XMRig's developer donation level and requires Monero with no custom or default arguments.
- Inspect binary and runtime diagnostics and export recent logs. Redaction is best-effort; review exports before sharing them.

Mining can use substantial CPU or GPU resources, electricity and cooling capacity. Run it only on systems where you have permission, and stop if the machine becomes unstable or overheats.

## Source review

Linux was rechecked at clean local `main` HEAD [`d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b`](https://github.com/FreetimeMaker/XMRiGUI-Linux/tree/d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b), tagged `v2.2.0`, unchanged from the previous review. The window title, Makefile, Debian control file and RPM spec declare 2.2.0; the Debian control file names the package `xmrigui`.

Compared with 2.1.0, Linux 2.2.0 checks for a verified XMRig release on each mining start instead of offering a manual download button, adds the optional Monero donation-time cycle, raises the Python floor to 3.10 and adds contributor-only formatting tools. See [Getting Started](./getting-started.md) for miner fallback and [Development](./development.md) for package commands and caveats. The Windows source pin is recorded on the [Windows page](./windows.md).

This was static inspection only: no builds, tests, app launches, installs, downloads or remote fetches. The source pin does not establish current remote HEAD or hosted package availability; see the separate [APT](../repositories/apt.md) and [DNF/YUM](../repositories/dnf-yum.md) guides for their index evidence.
