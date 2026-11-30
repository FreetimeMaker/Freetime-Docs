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
- Inspect binary and runtime diagnostics and export recent logs. Redaction is best-effort; review exports before sharing them.

Mining can use substantial CPU or GPU resources, electricity and cooling capacity. Run it only on systems where you have permission, and stop if the machine becomes unstable or overheats.

## Version and source review

The inspected Debian and RPM build metadata declares **2.1.0**. The [APT](../repositories/apt.md) and [DNF/YUM](../repositories/dnf-yum.md) guides record indexed versions separately from source declarations.

Reviewed the clean local checkout at [`7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570`](https://github.com/FreetimeMaker/XMRiGUI-Linux/tree/7f7ceeaa6a1512d56af34a7db13ca0a3ba7e5570), including `xmrigui.py`, `mining_tools.py`, `miner_installer.py`, `Makefile`, the package metadata and test files. No miner, GUI, app tests or package installations were run for this review.
