# Development

## Run from source

Use Python 3.9 or newer and a Linux graphical session with a session D-Bus. From the checkout:

```sh
git clone https://github.com/FreetimeMaker/XMRiGUI-Linux.git
cd XMRiGUI-Linux
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python xmrigui.py
```

The requirements include PyQt6 and `requests`. D-Bus integration uses `PyQt6.QtDBus`, not `dbus-python`.

## Code and tests

- `xmrigui.py`: Qt UI, profile persistence, D-Bus integration and miner process lifecycle.
- `mining_tools.py`: validation, miner-output parsing and diagnostics helpers.
- `miner_installer.py`: official XMRig release download and installation.

With development dependencies installed, run:

```sh
dbus-run-session -- python -m unittest discover -s tests -v
```

The suite uses temporary configurations and fake miners. Running the tests does not require a wallet or starting real mining.

## Packaging

The Makefile installs the Python application directly; PyInstaller is not required. Use `make deb` or `make rpm` in a compatible Linux environment. By default the targets may install dependencies via APT or DNF, using `sudo` when needed. In an already prepared environment, pass `SKIP_DEPS=1` to avoid package-manager changes. The version in the source packaging metadata does not prove that a release is available from the hosted repository.
