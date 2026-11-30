# APT

The inspected APT and RPM public keys share this primary OpenPGP fingerprint:

```text
E0C7B84FAF8A9BD74ED0D40592F06B1023F0829A
```

Compare the full fingerprint before trusting a downloaded key. If it differs, stop and check for a key rotation in the upstream repository. Keep signature verification enabled.

## Apps in the APT repository

| App                                                | Package name  | Indexed version | Package architecture | Purpose                                                       |
| -------------------------------------------------- | ------------- | --------------- | -------------------- | ------------------------------------------------------------- |
| [License Generator](../license-generator/index.md) | `license-gen` | `1.2.0`         | `all`                | Offline CLI and GUI for generating open-source license files. |
| XMRiGUI                                            | `XMRiGUI`     | `2.1.0`         | `amd64`              | Graphical wrapper for XMRig.                                  |

Source: the [checked-in `stable/main` package index](https://github.com/FreetimeMaker/Repoitories/blob/83a386adc6cfdf7a689ab7fe1a622e0e65124996/apt/dists/stable/main/binary-amd64/Packages). `all` describes the package, not the architectures supported by this repository source. Live availability and installation were not tested.

## Add the APT source

Check that `dpkg --print-architecture` reports `amd64`. Download and inspect the binary public key:

```sh
curl -fSLo freetime-repository.gpg https://repo.free-time.me/public.gpg
gpg --show-keys --with-fingerprint freetime-repository.gpg
```

After verifying the fingerprint, install the key:

```sh
sudo install -d -m 0755 /etc/apt/keyrings
sudo install -m 0644 freetime-repository.gpg /etc/apt/keyrings/freetime-repository.gpg
```

After installing the Key add the repository file:

```sh
sudo nano /etc/apt/sources.list.d/freetime-repository.list
```

Then paste following:

```text
deb [arch=amd64 signed-by=/etc/apt/keyrings/freetime-repository.gpg] https://repo.free-time.me/apt/ stable main
```

Then update the repository

```sh
sudo apt update
```

Use `apt search` to find a package, then `apt-cache policy` with its name to verify the candidate's origin before installing. The `signed-by` option scopes the key to this source; do not use `apt-key` or `trusted=yes`.
