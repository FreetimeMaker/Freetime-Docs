# DNF/YUM

The inspected APT and RPM public keys share this primary OpenPGP fingerprint:

```text
E0C7B84FAF8A9BD74ED0D40592F06B1023F0829A
```

Compare the full fingerprint before trusting a downloaded key. If it differs, stop and check for a key rotation in the upstream repository. Keep signature verification enabled.

## Apps in the RPM repository

| App | Package name | Indexed version–release | Package architecture | Purpose |
| --- | --- | --- | --- | --- |
| [License Generator](../license-generator/index.md) | `license-gen` | `1.3.0-1.fc45` | `noarch` | Offline generator for open-source license files. |
| [XMRiGUI](../xmrigui/index.md) | `xmrigui` | `2.2.0-1.fc45` | `x86_64` | Graphical wrapper for XMRig. |

Source: the primary package metadata referenced by the [checked-in `x86_64` repository index](https://github.com/FreetimeMaker/Repoitories/blob/4425e1f01cfdc75d987186e01e4cbcb2e5b3f21e/yum/x86_64/repodata/repomd.xml). The `fc45` suffix identifies the Fedora 45 build; it does not guarantee compatibility with other releases. The local `repomd.xml` and referenced primary metadata match the December 4 pin (`3b3211bc`). Both changed since `f05f334`, but the package versions, releases and architectures did not.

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
