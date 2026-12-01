# AMP - Announcement Media Player User Guide

**AMP (Announcement Media Player)** is a cross-platform desktop scheduling, playback, live-read, and logging utility designed to coordinate announcements and interstitials for radio stations, community broadcasters, podcast networks, and studio production workflows.

**Download AMP:** [https://get-amp.pages.dev/](https://get-amp.pages.dev/)

---

## Overview & Key Features

### 3 Dedicated Desktop Applications
All three editions share one station data folder and can run simultaneously on the same machine without conflict:
- **`AMP Admin`**: Full-width station management console for building show schedules, managing time-gated and rotating announcements, editing live-read scripts, sending off-air messages to hosts, managing audio/script files, reviewing compliance logs, and configuring station settings.
- **`AMP Live`**: Compact (`250px`-wide) studio console designed for live on-air broadcasts — keeps due announcements cached, ready to play, and synchronized to real-world station time alongside standalone pop-out script and notice windows.
- **`AMP Studio`**: Dedicated host workstation edition for pre-recording future shows, exporting show packages/playlists, and preparing evergreen fallback broadcasts.

### 3 Production Play Modes
- **`Live`**: Real-time on-air queue showing past, active (`Now`), and upcoming announcements with audio playback, waveforms, live-read teleprompter triggers, show transition spacers, and automatic `Up Next` show promo cards.
- **`Prerecord`**: Lets hosts select any future show date and time to retrieve, read, play, and log the exact announcements scheduled for that upcoming broadcast.
- **`Export`**: Generates a numbered, sequenced folder of all scheduled announcement audio, live-read scripts, optional `Up Next` copy, and `.m3u` playlists for a selected show — useful for hosts who record outside AMP or for combining an Evergreen fallback show with current announcements when a host is unavailable.

### Visual Scheduling, Time-Gated Campaigns & Rotation
- **Shows Calendar (`Shows`)**: Weekly show grid defining show names, short folder names (`Auto` or custom), hosts, schedules, descriptions, active status, and `Up Next` promo inclusion.
- **Announcements Scheduler (`Announcements`)**: Supports **Weekday/Hour Grid**, **Hourly**, and **One-Time** rules with 12-hour AM/PM scheduling across the interface.
- **Date-Gated Campaigns & Multi-Item Rotation**: Assign start/end date gates using a 2-month visual calendar picker, attach multiple audio tracks or scripts to rotate sequentially across occurrences within a gate, and inactivate individual gates or tracks non-destructively without losing playback history.
- **Schedule Auditing (`Issues`)**: Automatically detects and highlights show overlaps, announcement gaps, date overreaches, missing files, and unscheduled windows with direct links to fix them.

### Built-In Live Read Copy Editor & Standalone Pop-Out Windows
- **Copy Editor (`.txt` / `.md`)**: Write and edit live-read scripts directly inside AMP with rich formatting (bold, italic, underline, pronunciation/emphasis cues), automatic words-per-minute (WPM) read-time estimates, and safe copy/overwrite prompts.
- **Standalone Live Read Pop-Out**: Opens live reads in a dedicated native OS window with adjustable zoom, station-wide default font family and size settings, countdown/elapsed timing, optional **Backup MP3** playback right inside the reader, and one-click `"Mark as Read"` logging.

### Admin-to-Show Off-Air Messages (`Msgs`) & Version Notices
- **Off-Air Studio Messaging**: Send station-wide launch notices (`AMP Launch`) or targeted show messages (`All Shows` or selected shows) clearly marked **`DO NOT READ ON AIR`** so hosts never confuse internal notes with on-air copy.
- **Standalone Notice Pop-Outs & Read Tracking**: Opens notices cleanly in a dedicated native pop-out window (including on narrow `AMP Live` screens), tracks `Read (x/N)` acknowledgements per show, supports `"Only show once"` auto-archiving when all targeted shows have read, and prevents newly added shows from inheriting old open-ended messages.
- **Built-In Version Alerts & On-Demand Update Check**: Automatically alerts older workstations when a station folder has been updated by a newer version of AMP, and provides an on-demand **`Help -> Check for Updates...`** menu option (never background polling during broadcasts).

### File Manager (`Files`) & Folder Verification (`Check Folders`)
- **File Manager**: View every audio and script asset in `media_announcements`, inspect how many announcements reference each file, preview/edit files inline, and `Archive` or `Delete` unused files with instant undo support.
- **Folder Verification**: Scans `media_shows` and `media_evergreens` to catch missing show directories or stranded legacy folders and safely merges stranded files into active show or evergreen folders.

### Automated Logging, Compliance Exports & `Computer ID`
- **Proof-of-Performance Logs (`Log`)**: Automatically logs played audio, completed live reads, backup plays, missed slots, and extra plays with timestamps, durations, show context, and rotation lineage.
- **Filtering & Export**: Filter logs by date range, show, announcement, or status and export clean **`.csv`** or **`.xlsx` (Excel)** reports.
- **Optional `Computer ID`**: Courtesy workstation identification (`Personal` / `Shared`, edition-aligned `PC Use Type`, and optional custom name) displayed on startup and attached to notice acknowledgements for multi-PC stations.

### Broadcast Performance, Themes & Storage Resilience
- **Broadcast-Safe UI**: Includes **Light** and **Dark** themes, a global **Disable Animations** mode to minimize CPU/GPU load on studio machines, and audio playback protection so background refreshes never interrupt live audio.
- **Atomic Saves & Automatic Backups**: Every save writes atomically and maintains rolling backups inside `settings/backups/`. If a station file is damaged or empty, AMP detects it automatically and offers Admin-gated **`Try a Backup`** recovery.
- **Cloud-Drive & Offline Resilience**: Handles slow cloud-drive fetches with a live retry progress modal and recovers silently when a momentarily disconnected network or cloud folder returns.

---

## First-Time Configuration & Folder Setup

When launching AMP for the first time, select a **Main AMP Station Folder** in the **Folders** window. In **`AMP Admin`**, selecting a brand-new or empty path also offers **`Create New AMP Folder`** (with safety confirmation) to initialize blank data files and AMP's 5 organized subfolders without overwriting existing files:

1. **`settings` (Read & Write)**: Show schedules (`shows.json`), announcements (`announcements.json`), station settings, and rolling automated backups (`settings/backups/`).
2. **`logs` (Read & Write)**: Playout history and audit trails (`logs.json`).
3. **`media_announcements` (Read-Only or Read-Write)**: Station IDs, PSAs, underwriting spots, promos, and live-read script files (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.flac`, `.txt`, `.md`).
4. **`media_evergreens` (Read-Only or Read-Write)**: Prerecorded fallback show episodes organized by show short name.
5. **`media_shows` (Read-Only or Read-Write)**: Show tracks, playlists, and episodic audio organized by show short name.

### Advanced Folder Overrides, Network Shares & Cloud Drives
- In **Folders**, you can override any of the 5 subfolders individually if your station stores media on a separate drive or share.
- Mapped network drives (SMB/NAS) and synced cloud folders (Google Drive, Microsoft OneDrive, Dropbox) are supported when the local sync client is active and has write access to `settings` and `logs`.
- If `media_evergreens` and `media_shows` point to the same directory, AMP shares audio files found there across both workflows.

### macOS Optimization with `.noindex`
On macOS, adding `.noindex` to your main station folder name (for example, `AMP_Station.noindex`) provides three practical benefits:
- Prevents macOS Spotlight from cluttering **Finder Recents** with `.json` schedule and log files.
- Reduces the risk of non-Admin users accidentally opening or modifying raw station `.json` files.
- Eliminates background Spotlight indexing overhead whenever AMP writes logs or saves schedule updates.

---

## Installation & Authorization

Because AMP installers are distributed directly through GitHub Releases rather than the Mac App Store or Microsoft Store, macOS and Windows will display an unsigned-app warning on first launch. Follow the steps below once per computer.

### macOS Installation & Authorization (macOS 12 Monterey or Newer)

#### 1. Universal macOS Installer (`-Mac.dmg`)
- Each edition (`AMP Admin`, `AMP Live`, `AMP Studio`) ships as a single **Universal macOS `.dmg`** that runs natively on both **Apple Silicon (`arm64` — M1/M2/M3/M4)** and **Intel (`x64`)** Macs running **macOS 12.0 Monterey or newer**.
- Open the `.dmg` and drag the app into your **Applications** folder.

#### 2. Bypassing macOS Gatekeeper (First Launch Only)
1. Double-click the application to launch it. macOS will display a notice that the app cannot be opened because it is from an unidentified developer. Click **OK** / **Done**.
2. Open **System Settings** -> **Privacy & Security** and scroll to the **Security** section.
3. Next to the message stating that AMP was blocked, click **Open Anyway**.
4. Authenticate with your Mac password or Touch ID and click **Open** to confirm. Subsequent launches will open normally.
5. If macOS prompts for local network or folder access permissions, approve them so AMP can reach its local backend and your station folder.

---

### Windows Installation & Authorization (Windows 10 v1809+ / Windows 11 64-bit)

#### 1. Selecting Installer vs. Portable Format
- **Windows Installer (`-Windows-Installer.exe`)**: Installs the application into your standard Windows profile with Start Menu shortcuts. Each edition (`Admin`, `Live`, `Studio`) installs independently and shares station settings cleanly.
- **Windows Portable (`-Windows-Portable.zip`)**: Extract the entire `.zip` folder to your PC or USB drive before launching (do not run from inside the compressed `.zip` preview). All portable settings stay inside the extracted folder.

#### 2. Bypassing Windows Defender SmartScreen (First Launch Only)
1. When Windows displays *"Windows protected your PC"*, click **More info**.
2. Click **Run anyway** at the bottom right.
3. If Windows Defender Firewall prompts for local network access, allow it so AMP can communicate with its local server.

---

## License & Alternative Licensing

**AMP (Announcement Media Player)** is licensed under the **GNU General Public License v3.0 (GPLv3)**. See [LICENSE](./LICENSE) for the complete license terms.

Third-party open source libraries and their licenses are documented in [OPEN_SOURCE_LICENSES.md](./OPEN_SOURCE_LICENSES.md).

### Alternative Licensing
If you desire alternative licensing terms (such as an exemption from GPLv3 copyleft terms), please contact the developer to discuss custom arrangements.

---

## Liability and Usage

The developer is just a simple cave man lawyer. This code is provided without any kind of warranty or assurances. It might royally fail. It might mess something up. It does create and rename folders and files. It relies on code the author doesn't always understand. USE AT YOUR OWN RISK! But if it works for you and your organization, that's great. And if you open source it into something even more beautiful, that's also great.
