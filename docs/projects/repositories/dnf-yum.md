# DNF/YUM

The inspected APT and RPM public keys share this primary OpenPGP fingerprint:

```text
E0C7B84FAF8A9BD74ED0D40592F06B1023F0829A
```

Compare the full fingerprint before trusting a downloaded key. If it differs, stop and check for a key rotation in the upstream repository. Keep signature verification enabled.

## Apps in the RPM repository

| App | Package name | Indexed version–release | Package architecture | Purpose |
| --- | --- | --- | --- | --- |
| [License Generator](../license-generator/index.md) | `license-gen` | `1.3.0-1` | `noarch` | Offline generator for open-source license files. |
| [XMRiGUI](../xmrigui/index.md) | `xmrigui` | `2.2.0-1` | `x86_64` | Graphical wrapper for XMRig. |

Source: the primary package metadata referenced by the [checked-in `x86_64` repository index](https://github.com/FreetimeMaker/Repoitories/blob/0100f867e0b9bc01483bc6c0e2d55e5d698e1867/yum/x86_64/repodata/repomd.xml). The current index references Zstandard-compressed primary metadata. Both packages retain their upstream versions and architectures, but their RPM release changed from `1.fc45` in the earlier snapshots to `1`.

## Add the RPM repository

Check that `uname -m` reports `x86_64`. Download the armored public key and verify its fingerprint:

```sh
curl -fSLo freetime-repository.asc https://repo.free-time.me/yum/x86_64/public.asc
gpg --show-keys --with-fingerprint freetime-repository.asc
```

Save the following as `/etc/yum.repos.d/freetime-repository.repo`:

```ini
[freetime-repository]
name=Freetime Repository
baseurl=https://repo.free-time.me/yum/x86_64/
enabled=1
gpgcheck=1
repo_gpgcheck=1
gpgkey=https://repo.free-time.me/yum/x86_64/public.asc
```

Run

```sh
sudo dnf --refresh makecache
```

If prompted to trust metadata or package keys, compare the fingerprint with the verified key. Check that the RPM supports your distribution and release before installing; matching `x86_64` alone is not enough.
