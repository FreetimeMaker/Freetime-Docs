# Development

[Project overview](./index.md) · [Windows build instructions](./windows.md)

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

Run the matching command from the checkout on a compatible Linux system:

```sh
sudo make install  # Direct installation
make deb           # Debian / Ubuntu package
make rpm           # Fedora / RPM package
```

These targets install dependencies via APT or DNF by default, using `sudo` when needed. APT also refreshes its index. To avoid package-manager changes on a prepared system, use `sudo make install SKIP_DEPS=1`, `make deb SKIP_DEPS=1` or `make rpm SKIP_DEPS=1`. On other distributions, prepare the dependencies manually and use `SKIP_DEPS=1`.

- Direct installation copies Python scripts to `/usr/local/bin` and the desktop entry and icon to `/usr/share`; it does not use PyInstaller. At this revision, `sudo make uninstall` removes the helper scripts, icon and desktop entry but leaves `/usr/local/bin/xmrigui` behind. Remove that launcher separately only if it came from this direct install.
- `make deb` stages files in `xmrigui_2.2.0_amd64/` and writes `xmrigui_2.2.0_amd64.deb` at the checkout root. The package declares Python 3.10+, `python3-pyqt6` and `libuv1-dev`. Install a locally built package with `sudo apt install ./xmrigui_2.2.0_amd64.deb`.
- `make rpm` builds an `x86_64` RPM using `xmrigui.spec` and copies it to the checkout root. Its release suffix depends on the build distribution. The RPM declares Python 3.10+ and `python3-pyqt6`; install the exact local RPM filename with `sudo dnf install ./<filename>.rpm`.
