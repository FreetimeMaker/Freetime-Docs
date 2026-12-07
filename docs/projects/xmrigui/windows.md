---
title: XMRiGUI for Windows
---

# XMRiGUI for Windows

[Project overview](./index.md) · [Linux setup](./getting-started.md) · [Windows source code](https://github.com/FreetimeMaker/XMRiGUI-Windows)

The native Windows port is built with C#, WinUI 3 and .NET 8. It targets **Windows 10 version 2004 (build 19041) or later, x64**. It does not need Python, Qt or WSL.

## Install and configure

1. Look for a ZIP or installer on the [Windows releases page](https://github.com/FreetimeMaker/XMRiGUI-Windows/releases). Extract the entire ZIP or run the installer; keep `XMRiGUI.exe` with its accompanying runtime files. The installer offers to launch the app at the end; clear that option if you only want to install it.
2. A normal launch shows the window without starting mining. Review the pool, wallet and arguments in each profile before starting. The app stores settings as plain JSON in `%APPDATA%\XMRiGUI\xmrigui.json`; treat that file as sensitive.
3. At startup, the app looks for `xmrig.exe` beside the app, in its `miner` subdirectory, and in `%LOCALAPPDATA%\XMRiGUI\miner`. If none is found, it tries to download the official stable Windows x64 XMRig ZIP from GitHub, checks its size and SHA-256 digest, and installs the executable in the user-local miner directory without administrator rights. Existing binaries are not updated. Check **Diagnostics** if the download or miner startup fails.

The Inno Setup script describes an unsigned installer. SmartScreen or antivirus may warn about unsigned software or flag mining software as potentially unwanted. Verify the source of the download and follow your security policy; do not disable protections merely to proceed.

## Profiles and controls

The port provides three named profiles, field validation, session statistics, tray controls, best-effort log redaction and optional restart after unexpected miner exits. Copying settings stops the destination profile without restarting it. Review exported logs before sharing them. The Windows donation setting passes XMRig's `--donate-level` in the normal profile command; it is not the Linux hourly donation mining-time feature. XMRig may enforce its own minimum.

The app uses one instance per Windows user session. Pass these arguments to `XMRiGUI.exe`:

- No arguments or `--open`: show the window without starting mining.
- `--close`: hide the window without stopping mining.
- `start`: validate and attempt to start all three profiles.
- `stop`: stop app-managed miners and cancel pending retries.

## Build and package from source

On Windows, use a .NET SDK that can build .NET 8 projects, or Visual Studio 2022 or later with the **WinUI application development** workload. If opening `XMRiGUI.slnx`, use a Visual Studio version that supports that solution format. From PowerShell:

```powershell
git clone https://github.com/FreetimeMaker/XMRiGUI-Windows.git
cd XMRiGUI-Windows
dotnet build XMRiGUI.csproj
dotnet publish XMRiGUI.csproj -c Release -o Releases/publish
```

NuGet restores Windows App SDK and Newtonsoft.Json dependencies. The project publishes an unpackaged, self-contained `win-x64` app with both .NET and Windows App SDK runtimes; Release publishing excludes the project's debug symbols. Distribute the entire `Releases/publish` directory, not just the executable, or open `installer.iss` in Inno Setup and select **Compile** after publishing. The script uses that directory and sets the installer base name to `XMRiGUI_Setup`.

The repository documents `powershell -NoProfile -File tests/Smoke-WinUI.ps1` after a Debug build on an interactive Windows desktop. This launches the GUI to check startup and hide/reopen behavior, so it was not run for this review.

## Source review

Checked the clean local `master` checkout at [`8226456d579300d53beca66cb04de16b4ec6a9a5`](https://github.com/FreetimeMaker/XMRiGUI-Windows/tree/8226456d579300d53beca66cb04de16b4ec6a9a5), tagged `v2.0.0`. The assembly and installer declare 2.0.0. This was static inspection only: no build, publish, install, GUI, miner or smoke test ran, and no remote or published artifact was verified.
