# Getting Started

[Project overview](./index.md) · [Troubleshooting](./troubleshooting.md)

## Install on Linux

- **Debian or Ubuntu:** follow the [APT setup guide](../repositories/apt.md). Check the candidate and origin with `apt-cache policy` before installing. The upstream instructions use `xmrigui`, but the inspected APT index spells the package `XMRiGUI`; use the name your configured source actually resolves rather than assuming the index and package headers agree.
- **Fedora:** follow the [DNF/YUM setup guide](../repositories/dnf-yum.md), then run `sudo dnf install xmrigui` if the indexed RPM matches your distribution and release.

Alternatively, [run from source](./development.md#run-from-source). Launch **XMRiGUI** from the desktop menu or run `xmrigui` after installing the package. A normal launch lets you inspect settings without starting mining.

## Check the miner and profile

1. Open **Diagnostics** and check the resolved XMRig binary path and version. If no executable is found, the **Download official XMRig…** action offers a Linux x86-64 static build from the official upstream releases. The download requires confirmation and network access, checks the archive size and SHA-256 digest, and does not overwrite an existing binary.
2. Review the selected profile's pool, user or wallet, and additional arguments before starting it. Profile validation checks input such as the pool address, required user field, numeric ranges and argument quoting. A thread count of `0` means automatic selection.
3. When you intentionally start a profile, check the log for errors and the session panel for reported hashrate and share counts. Use the profile's stop control to end the session.

The local profile configuration is stored in `~/.config/xmrigui.json`. Treat it as sensitive if it contains pool credentials or wallet information. Review redacted logs before sharing them.
