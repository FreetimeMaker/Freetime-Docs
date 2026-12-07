# Troubleshooting

[Project overview](./index.md) · [Linux setup](./getting-started.md) · [Native Windows port](./windows.md)

## The window does not open

Run `xmrigui` from a terminal to see startup errors. Check that PyQt6 and QtDBus are available in the Python environment and that the session has a graphical display and D-Bus. If the error specifically reports a missing session bus, try `dbus-run-session -- xmrigui` from the graphical session.

On WSL, use WSL 2 with WSLg and run as your normal user. From PowerShell, `wsl --list --verbose` shows the distribution version and `wsl --update` updates WSL. On Ubuntu with pip-installed PyQt6, a missing `xcb` plugin dependency may require `libxcb-cursor0`. If a session bus is unavailable, install `dbus` and try `dbus-run-session -- xmrigui` (or `dbus-run-session -- python xmrigui.py` from source). Separate private buses do not share the single-instance check; launch only one copy when using that workaround.

If loading `~/.config/xmrigui.json` fails, back it up before inspecting or moving it. The application does not intentionally overwrite an existing configuration that it cannot parse.

## The miner does not start

Check **Diagnostics** for the release-check status and the resolved binary path and version. Each mining start checks GitHub for the latest stable Linux x86-64 XMRig release. If a version is missing from the cache, the app downloads and verifies it; a cached version is reused. If the check or download fails, the status reports the error and the app falls back to the newest cached release or an existing executable in `/opt/xmrigui/xmrig`, next to the application, in its `miner/` subdirectory, or at `$XDG_DATA_HOME/xmrigui/miner/xmrig`. Mining does not start if no executable is available. There is no manual **Download official XMRig…** button in this source version.

If a binary is available, check validation errors and the miner log: verify the pool address, user or wallet, thread count, `Donation mining time (%)` and the separate XMRig developer donation level, plus quoting in additional arguments. Stopping a profile while the release check is in progress cancels that pending start, so the miner will not launch later. Unsupported platforms report a Linux x86-64/amd64 requirement instead of downloading.

Huge Pages, MSR and permission messages come from miner diagnostics. Do not run the entire GUI as root merely to silence a warning.

## A profile stops or keeps retrying

Check whether the miner exited or is still alive and reconnecting to the pool. Automatic restart handles unexpected exits, not all connection failures. Stop the profile manually to cancel a pending retry. Export the recent log if needed and check it for secrets before sharing.

## The miner uses the project wallet

A non-zero `Donation mining time (%)` intentionally swaps the `--user` argument to the project donation address during the donation phase, on the same pool and with the profile's configured password. The saved profile wallet is not changed. For example, `5%` runs your profile for 57 minutes of each hour and then the donation phase for 3 minutes; `100%` always donates and `0%` disables it. Stopping or restarting the profile resets the cycle. This is a runtime split, not a share of payouts, and it is separate from XMRig's `--donate-level` argument, which the app still sends from the legacy `donate` configuration key (default `0`); that key has no dedicated field in this UI.

If a non-zero value shows `Donation mining requires Monero and no custom or default arguments`, select Monero and clear both custom arguments and default-config mode, or set the field to `0`. Existing developer donation percentages are not migrated into this field.

## The package cannot be found

Refresh the index and verify the candidate's name, origin and architecture using the [APT](../repositories/apt.md) or [DNF/YUM](../repositories/dnf-yum.md) guide. If no compatible candidate is available, use the [source setup](./development.md#development-run-from-source) rather than disabling signature checks.
