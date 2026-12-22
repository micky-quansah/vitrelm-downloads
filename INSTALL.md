# Installing Vitrelm for a user

Official GitHub repository — [micky-quansah/vitrelm-downloads](https://github.com/micky-quansah/vitrelm-downloads)

[Latest Android APK](https://github.com/micky-quansah/vitrelm-downloads/releases/latest/download/Vitrelm-android.apk) · [Checksums](https://github.com/micky-quansah/vitrelm-downloads/releases/latest/download/SHA256SUMS)

Expected Android signing certificate SHA-256 `6e6ca2a6ecc2c442de96daad7ce2c57a4e1e34e06d01dc8b38a0f1db2c94150c`

1. Confirm the target device, OS version and whether this is an update. Public releases can be downloaded without signing in. Never request a token, vault passphrase or financial backup in chat.
2. Inspect [stable release metadata](https://api.github.com/repos/micky-quansah/vitrelm-downloads/releases/latest) or run the read-only command below. If access fails, explain that the release may be unavailable. Never substitute a fork, debug build or source archive.
3. For Android, match the exact asset name `Vitrelm-android.apk` and package ID `com.personalfinancialaid.mobile`. Check the release minimum OS and version. Download the APK and SHA256SUMS from the same tag. Compare the file SHA-256 with the published value and check the APK signer against the maintainer's trusted certificate before installing. Stop on mismatches or missing verification. For Windows, macOS and Linux, match the exact platform and architecture in the [download table](README.md#download-vitrelm-1310). Verify the asset against SHA256SUMS-desktop.txt from the same tag. Explain Windows is unsigned and Mac uses a local certificate without notarization. Never override OS protections. For iPhone and iPad, use the [installable web beta](https://micky-quansah.github.io/vitrelm-downloads/app/) in Safari and follow the [Home Screen steps](README.md#try-the-free-beta). Never offer an unsigned IPA. For quick tests on any device, prefer the demo with fictional data.
4. Preserve existing data. Confirm an encrypted backup before updating. Never uninstall, clear data, downgrade or bypass device protections. Follow the [device steps](README.md). Leave device approval prompts to the owner.
5. Confirm successful launch and check the version where available. Report whether the file was downloaded, installation was requested or installation was verified.

```sh
gh release view --repo micky-quansah/vitrelm-downloads --json tagName,assets,body,url
```
