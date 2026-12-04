# Installing AMP

Follow the requirements and installation steps for your computer below. Installation takes about two minutes.

## System Requirements

AMP ships as a native desktop application with no external database, browser setup, or monthly service required.

- **macOS:** Universal app (`.dmg`) running natively on both **Apple Silicon (`arm64`, M1–M4)** and **Intel (`x64`)** Macs. macOS 11 (Big Sur) or newer recommended.
- **Windows:** **Windows 10 or Windows 11 (64-bit / `x64`)**. Available as a standard **Windows Installer (`.exe`)** or a zero-install **Windows Portable (`.zip`)** package.
- **Station Folder & Sync:** Stores schedules, audio, scripts, and logs in plain files inside a single station folder. Works fully offline on one PC or synchronized across studio computers via Google Drive, Microsoft OneDrive, Dropbox, or a local network share (SMB / NAS).

## Installing on Windows

1. Visit [https://get-amp.pages.dev/](https://get-amp.pages.dev/).
2. Under your chosen edition (**AMP Admin**, **AMP Studio**, or **AMP Live**), click **Windows Installer (.exe)** or **Windows Portable (.zip)**.
3. For the **Installer (.exe)**, double-click the `.exe` file in your **Downloads** folder. For **Portable (.zip)**, extract the full zip archive to a folder on your PC first (do not run from inside the compressed `.zip` preview), then run the `.exe` inside.
4. If Windows shows a blue **"Windows protected your PC"** prompt:
   - Click **More info**.
   - Click **Run anyway**.
5. Follow the setup prompts (for the installer) and open AMP.

<!-- SCREENSHOT: v1.0-02-os-security-prompt.png -->

> **NOTE:** Because AMP is free, community-built open-source software, Windows asks you to confirm the app once on first launch.

## Installing on macOS

1. Visit [https://get-amp.pages.dev/](https://get-amp.pages.dev/).
2. Under your chosen edition (**AMP Admin**, **AMP Studio**, or **AMP Live**), click **macOS (Universal .dmg)**.
3. Double-click the downloaded `.dmg` file.
4. Drag the **AMP** app icon into your **Applications** folder.
5. Open **Applications**, right-click (or Control-click) **AMP**, and choose **Open**.
6. Click **Open** on the macOS confirmation prompt.

> **TIP:** If macOS blocks the app on double-click, open **System Settings -> Privacy & Security**, scroll down, and click **Open Anyway** next to AMP.

## Setting Up Cloud Sync (Google Drive & Similar Services)

If multiple studio computers share one station schedule and log, install a desktop cloud-sync client (or mount an office network share) before connecting your folder in AMP.

### Google Drive for Desktop

1. Download and install Google Drive for Desktop from [https://www.google.com/drive/download/](https://www.google.com/drive/download/).
2. Sign in to the Google account that holds your shared AMP station folder.
3. Open Google Drive preferences and select **Mirror files** so the entire station folder stays stored locally on disk.
   - If your computer uses **Stream files** instead of Mirror files, right-click your AMP station folder in File Explorer or Finder and choose **Offline access -> Available offline**.
4. Wait for the initial sync to finish before launching AMP so all `.mp3` spots and `.json` files play instantly without streaming lag.

> **IMPORTANT (macOS Time Machine & OS Backups):** Time Machine and local OS backup tools only back up files that are stored locally on disk (hydrated). Cloud-only **Stream files** stubs are skipped. On any computer responsible for backing up your station folder, verify Google Drive is set to **Mirror files** (or the AMP folder is explicitly marked **Available offline**) before archiving or deleting older files.

### Microsoft OneDrive

1. Download and install OneDrive from [https://www.microsoft.com/en-us/microsoft-365/onedrive/download](https://www.microsoft.com/en-us/microsoft-365/onedrive/download) (or sign in to the built-in Windows OneDrive app).
2. Right-click your shared AMP station folder and choose **Always keep on this device** so audio tracks remain cached locally for reliable offline playback.

### Dropbox

1. Download and install the Dropbox desktop app from [https://www.dropbox.com/install](https://www.dropbox.com/install) and sign in.
2. Right-click your shared AMP station folder and choose **Make available offline** to prevent playback delays.

### Local Network Share (SMB / NAS) or Single PC

- **Office / Studio Network Share:** Ask your station engineer or network administrator to map the shared volume so it mounts automatically at login, with read/write permission to `settings/` and `logs/`.
- **Single PC (Standalone):** You can store your AMP station folder directly on your local drive if you do not need multi-computer sync.

> **TIP:** On macOS, add `.noindex` to the end of your main station folder name (for example, `AMP_files.noindex`). This prevents macOS Spotlight from cluttering **Finder Recents** with `.json` schedules and logs, eliminates background Spotlight indexing during broadcasts, and reduces accidental edits by non-Admin users.
