# Troubleshooting & Safe Reset

AMP is designed to protect your broadcast if a shared drive disconnects or a local cache goes stale. Use the recovery actions below whenever a warning appears.

## If You See "Connection Lost — Offline Folder"

1. Check that your shared drive app (Google Drive for Desktop, Microsoft OneDrive, Dropbox, or network drive) is running and signed in.
2. Confirm you can open your **AMP FOLDER** normally in File Explorer (Windows) or Finder (macOS).
3. Return to AMP and click **Retry Sync**.
4. If the folder is accessible on disk but schedule data still fails to load, click **Reset Cache & Reload** (keeps your folder paths) or **Configure Folders** to re-select your **AMP FOLDER**.

<!-- SCREENSHOT: v1.0-13-connection-lost-overlay.png -->

> **NOTE:** If an audio track is already playing when a drive hiccups, AMP lets the current spot finish cleanly. If a slow cloud drive triggers a startup retry dialog, you can click **Use AMP while data loads** to view the interface while files finish syncing.

## Resetting Preferences Without Losing Your Folders

If AMP feels stuck after an upgrade or displays stale cached audio:

1. Click **Folders** in the bottom footer bar to open **Settings & Storage Folders**.
2. Click **Help** inside the modal to open the Help & **System Maintenance & Reset** view.
3. Under **Reset Preferences**, click **Reset Prefs**.
4. Confirm to clear UI preferences and Chromium cache while keeping your configured **AMP FOLDER** paths intact.

<!-- SCREENSHOT: v1.0-14-maintenance-reset.png -->

> **WARNING:** Only click **Factory Reset** (**Full Factory Reset**) if you want to clear all saved folder links and restart AMP in an unconfigured state. Neither **Reset Prefs** nor **Factory Reset** deletes files inside your station's shared folder.

## Checking for Updates

AMP never polls the internet for software updates in the background during broadcasts. Whenever you want to check for a newer release manually:

1. Open **Help -> Check for Updates...** in the top menu bar (on Windows or macOS).
2. AMP compares your installed version against the latest public release on GitHub and offers a direct link to [https://get-amp.pages.dev/](https://get-amp.pages.dev/) if an update is available.

## Getting Help & Official Links

- **AMP Website & Downloads:** [https://get-amp.pages.dev/](https://get-amp.pages.dev/)
- **GitHub Repository & Source Code:** [https://github.com/JON99999/AMP](https://github.com/JON99999/AMP)
- **Report Bugs or Ask Questions:** [https://github.com/JON99999/AMP/issues](https://github.com/JON99999/AMP/issues)
- When reporting an issue, include your AMP version number (from **Help -> About AMP** on Windows or **AMP -> About AMP** on macOS) and your operating system.
