# Physical iPhone installation (owner-side signing)

This development build targets the **staging Supabase project**, not production. It is an unsigned IPA; xtool signs it for the connected device during installation. Physical-device validation is not complete until the app has been installed and exercised on the iPhone.

## Windows 11 with WSL2

1. Download the `preped-ios-device-unsigned-ipa` artifact from the successful GitHub Actions run and extract `PrepEdApp.ipa` to your Windows Downloads folder.
2. Install WSL2 with Ubuntu and install `usbipd-win` on Windows. Follow the [xtool Linux/WSL installation guide](https://xtool.sh/documentation/xtooldocs/installation-linux).
3. On the iPhone, connect by USB, tap **Trust This Computer**, then open **Settings → Privacy & Security → Developer Mode** and enable it. Restart if iOS asks.
4. In an Administrator PowerShell window, find the iPhone's BUSID and attach it to WSL:
   ```powershell
   usbipd list
   usbipd bind --busid <BUSID>
   usbipd attach --wsl --busid <BUSID>
   ```
5. In Ubuntu/WSL, authenticate your Apple account locally and confirm the device is visible:
   ```bash
   xtool auth login --mode password
   xtool devices
   ```
   For a paid Apple Developer Program team using an App Store Connect API key, use xtool's `--mode key` login instead. Password mode uses Apple's web/private developer services; enter your password and any two-factor code only in your own terminal. Never send credentials to ChatGPT.
6. Install the downloaded IPA (replace the Windows username with your actual Windows profile name):
   ```bash
   xtool install /mnt/c/Users/<WindowsUser>/Downloads/PrepEdApp.ipa
   xtool launch com.preped.mobile
   ```
7. If iOS asks, approve the developer profile under **Settings → General → VPN & Device Management**. Open PrepEd and verify sign-in, study progress, offline use, and synchronization.

## Mac alternative

Install xtool using its macOS instructions, connect and trust the iPhone, then run `xtool auth login --mode password`, `xtool devices`, `xtool install /path/to/PrepEdApp.ipa`, and `xtool launch com.preped.mobile`.

**Signing and device limits:** Apple account authentication, device registration, and provisioning happen locally on your computer. This workflow does not receive your Apple credentials. No physical-device test is claimed until you complete the installation and test the app on the iPhone.
