# Development

Source reviewed on **2026-11-30** at local HEAD `d4d6320c1c40b0bf4fbf6a3ade6cb93424d5d26b`; see [Source review](./index.md#xmrigui-source-review) for scope and limits.

## Run from source

Use Python 3.10 or newer and a Linux graphical session with a session D-Bus. The Debian control file and RPM spec both declare `python3 >= 3.10`. From the checkout:

```sh
git clone https://github.com/FreetimeMaker/XMRiGUI-Linux.git
cd XMRiGUI-Linux
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python xmrigui.py
```

The requirements include PyQt6 and `requests==2.34.2`. D-Bus integration uses `PyQt6.QtDBus`, not `dbus-python`.

## Code and tests

- `xmrigui.py`: Qt UI, profile persistence, D-Bus integration, miner process lifecycle, pending-start handling and one-hour donation-phase scheduling.
- `mining_tools.py`: validation, miner-output parsing and diagnostics helpers.
- `miner_installer.py`: official XMRig release check, verified download, per-version release cache and local-binary discovery. The UI calls `prepare_latest_miner()` on each mining start; `install_latest()` remains available as the explicit destination installer.
- `package.json`, `package-lock.json`, `.prettierrc`, `.prettierignore` and `lefthook.yml`: optional npm development tooling that runs Prettier on staged files. These are not application runtime dependencies.

With development dependencies installed, run:

```sh
dbus-run-session -- python -m unittest discover -s tests -v
```

The suite uses temporary configurations and fake miners. Running the tests does not require a wallet or starting real mining. The current test files also cover the donation-phase wallet override, cached-release reuse and cancellation of a start stopped during the release check.

## Packaging

The Makefile installs the Python application directly; PyInstaller is not required. Use `make deb` or `make rpm` in a compatible Linux environment. The Makefile's `package` variable is `xmrigui_2.2.0_amd64`; `make deb` builds that directory with `dpkg-deb`, and `make rpm` uses `xmrigui.spec`, which declares `Version: 2.2.0`. By default the targets may install dependencies via APT or DNF, using `sudo` when needed. In an already prepared environment, pass `SKIP_DEPS=1` to avoid package-manager changes. The version in the source packaging metadata is a declaration only; it does not prove that a release is available from the hosted repository.
