# Troubleshooting

## The window does not open

Run `xmrigui` from a terminal to see startup errors. Check that PyQt6 and QtDBus are available in the Python environment and that the session has a graphical display and D-Bus. If the error specifically reports a missing session bus, try `dbus-run-session -- xmrigui` from the graphical session.

If loading `~/.config/xmrigui.json` fails, back it up before inspecting or moving it. The application does not intentionally overwrite an existing configuration that it cannot parse.

## The miner does not start

Check **Diagnostics** for the resolved binary path and version. The binary must be executable and compatible with the system. If the binary is available, check validation errors and the miner log: verify the pool address, user or wallet, thread and donation values, and quoting in additional arguments.

Huge Pages, MSR and permission messages come from miner diagnostics. Do not run the entire GUI as root merely to silence a warning.

## A profile stops or keeps retrying

Check whether the miner exited or is still alive and reconnecting to the pool. Automatic restart handles unexpected exits, not all connection failures. Stop the profile manually to cancel a pending retry. Export the recent log if needed and check it for secrets before sharing.

## The package cannot be found

Refresh the index and verify the candidate's name, origin and architecture using the [APT](../repositories/apt.md) or [DNF/YUM](../repositories/dnf-yum.md) guide. If no compatible candidate is available, use the [source setup](./development.md#run-from-source) rather than disabling signature checks.
