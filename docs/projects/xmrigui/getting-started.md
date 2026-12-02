# Getting Started

[Project overview](./index.md) · [Troubleshooting](./troubleshooting.md)

Source reviewed on **2026-11-30** at local HEAD `d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b`; see [Source review](./index.md#xmrigui-source-review) for scope and limits.

## Install on Linux

- **Debian or Ubuntu:** follow the [APT setup guide](../repositories/apt.md). Check the candidate and origin with `apt-cache policy` before installing. The source tree now declares the lowercase package name `xmrigui`, but the inspected APT index records `XMRiGUI`; use the name your configured source actually resolves rather than assuming the index and package headers agree.
- **Fedora:** follow the [DNF/YUM setup guide](../repositories/dnf-yum.md), then run `sudo dnf install xmrigui` if the indexed RPM matches your distribution and release.

Alternatively, [run from source](./development.md#development-run-from-source). Launch **XMRiGUI** from the desktop menu or run `xmrigui` after installing the package. A normal launch lets you inspect settings without starting mining.

## Check the miner and profile

1. Open **Diagnostics** and check the resolved XMRig binary path and version. Each intentional mining start checks the official XMRig GitHub repository for the latest stable Linux x86-64 release. If that version is not cached, the app downloads `xmrig-<version>-linux-static-x64.tar.gz`, verifies the asset size and SHA-256 digest, and installs `xmrig` under `$XDG_DATA_HOME/xmrigui/miner/releases/<tag>/xmrig` (default: `~/.local/share/xmrigui/miner/releases/<tag>/xmrig`) without administrator privileges. Cached versions are reused. There is no manual **Download official XMRig…** button or confirmation dialog in this source version.
2. If the release check or download fails, **Diagnostics** reports the error and the app uses the newest cached release, or an existing executable in `/opt/xmrigui/xmrig`, next to the application, in its `miner/` subdirectory, or at `$XDG_DATA_HOME/xmrigui/miner/xmrig`. Mining does not start when no executable is available.
3. Review the selected profile's pool, user or wallet, and additional arguments before starting it. Profile validation checks input such as the pool address, required user field, numeric ranges and argument quoting. A thread count of `0` means automatic selection. The separate `Donation mining time (%)` field accepts `0`–`100` and is not the XMRig developer donation level.
4. When you intentionally start a profile, check the log for errors and the session panel for reported hashrate and share counts. Use the profile's stop control to end the session. Stopping a profile while the XMRig check is still running cancels that pending start.

With a non-zero donation mining time, a Monero profile alternates within each one-hour cycle. For example, `5%` mines to your profile for 57 minutes, then restarts for a 3-minute phase that uses the project donation address on the same pool. A value of `100` donates for the whole cycle; `0` disables the feature. The saved wallet is never changed, stopping or restarting resets the cycle, and this is a process-runtime split rather than a share of payouts. A non-zero value is rejected for non-Monero coins and for profiles using custom arguments or default-config mode.

The local profile configuration is stored in `~/.config/xmrigui.json`. A new `donation_percent` key defaults to `"0"` when older configurations are read. Treat the file as sensitive if it contains pool credentials or wallet information. Review redacted logs before sharing them.
