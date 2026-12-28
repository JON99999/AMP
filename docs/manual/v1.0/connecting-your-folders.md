# Connecting Your Station Folders

When you open AMP for the first time, point it to the root station folder where your station stores its settings, logs, scripts, and audio.

## AMP's 5-Folder Station Layout

Inside your root **AMP FOLDER**, AMP organizes station data into five standard subfolders:

- **`settings/`**: `announcements.json`, `shows.json`, `station_settings.json`, and `backups/`
- **`logs/`**: `logs.json` and `loghistory/`
- **`media_announcements/`**: Prerecorded `.mp3` spots and live-read script files (`.txt`, `.md`, `.pdf`, or images), plus `archived/` and `deleted_in_AMP_OK_to_purge/` subfolders
- **`media_evergreens/`**: Evergreen music and filler audio
- **`media_shows/`**: Show audio folders and `.m3u` playlists

## First-Time Folder Setup

1. Launch AMP.
2. Click **Folders** in the bottom footer bar (or **View -> Folders** in the menu bar) to open **Settings & Storage Folders**.
3. If you are in **AMP Admin**, click **Enter Admin Mode** on the **For Administrators ONLY** prompt when configuring folders.
4. Under **AMP FOLDER**, click **Browse** and select your station's root folder (or an unzipped practice pack such as `AMP_Demo_WKRP_v1.0`).
5. *(Optional)* Expand **Advanced - Folder Overrides** only if your station stores **Settings Folder**, **Media_Announcements Folder**, **Media_Evergreens Folder**, **Media_Shows Folder**, or **Logs Folder** in separate locations.
6. Click **Save and Close**.

<!-- SCREENSHOT: v1.0-03-first-launch-folders.png -->

> **NOTE:** Most stations keep their root **AMP FOLDER** inside a synced drive (such as Google Drive for Desktop or Dropbox) so every studio computer stays in sync automatically.

## Starting a Brand-New Station (AMP Admin)

If you are setting up a brand-new station folder in **AMP Admin** and select an empty or not-yet-created path:

1. Click **Save and Close** in **Settings & Storage Folders**.
2. On the **Missing Folders / Files Detected** prompt, click **Create New AMP Folder** (available in **AMP Admin** only).
3. Review the target path and any safety cautions in the **Confirm: Create New AMP Folder** prompt, then click **Yes, Create Folder**.
4. AMP creates the missing 5-folder layout (including `media_announcements/archived/` and `media_announcements/deleted_in_AMP_OK_to_purge/`) and blank `announcements.json`, `shows.json`, and `logs.json` files without overwriting any existing files.

## Checking Your Connection

1. Open the **Player** tab and confirm your station's shows and upcoming spots appear.
2. If your schedule loads without a **Storage Folders Required** or **Connection Lost** banner, you are ready to broadcast.

<!-- SCREENSHOT: v1.0-04-player-loaded.png -->

> **WARNING:** Do not rename or move AMP's internal subfolders (`settings`, `logs`, `media_announcements`, `media_evergreens`, `media_shows`) while AMP is open.
