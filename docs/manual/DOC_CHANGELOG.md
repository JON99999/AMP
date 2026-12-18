# What's Changed (AMP & Manual History)

This evergreen appendix summarizes user-facing changes across approved AMP releases and explains which versions share full station-folder compatibility.

> **TIP:** Looking for detailed developer notes? View the full technical [CHANGELOG.md on GitHub](https://github.com/JON99999/AMP/blob/main/CHANGELOG.md).

---

## Station Folder Compatibility Summary

All three editions (**AMP Admin**, **AMP Studio**, and **AMP Live**) share one station folder (`settings/` and `logs/`).

- **Compatible Together (`v1.0.0` – `v1.0.1`)**: Any mix of `v1.0.0` and `v1.0.1` machines can share the same station folder safely without requiring every workstation to upgrade at the exact same time.
- **Upgrade Required (Schema Change)**: If a future release changes the station data format, older machines automatically enter **Read-Only Mode** with an **Upgrade** link until updated.

---

## v1.0.1 (Released 2026-12-01)

### Live & Studio Broadcast Improvements
- **Steadier `AMP Live` Header**: Locked `"Live Broadcast"` to a single line and aligned the `"Refresh: m:ss"` countdown so the compact 250px header no longer shifts height as seconds tick.
- **Clearer Empty-Window Timing**: When no announcement falls inside the immediate short display window, `AMP Live` now displays **`Next Announcement: h:mm AM/PM`** (or the upcoming date when more than 12 hours away on a future day) instead of `"No upcoming announcements scheduled"`.
- **Clearer Slow-Sync Button**: Renamed `"Just Show Me Anyway"` to **`"Use AMP while data loads"`**.
- **On-Demand Update Check**: Added **`Help → Check for Updates...`** in the desktop menu bar (checks GitHub only when clicked, never in the background).

### Admin Improvements
- **Create New AMP Folder**: Added an `AMP Admin`-only **`"Create New AMP Folder"`** option on the Missing Folders prompt with a safety confirmation dialog and automatic subfolder creation (`archived/` and `deleted_in_AMP_OK_to_purge/`).
- **Messages & Schedule Polish**: Updated message end-date presets to `"1 week"` and `"2 weeks"`, added blank-date save confirmation, renamed `"Test Pop-up"` to **`"Preview"`**, and added tooltips on locked past-play gate Start inputs.

### Manual Updates in v1.0.1
- Updated **Chapter 03 (Connecting Your Station Folders)** with `"Create New AMP Folder"` setup steps.
- Updated **Chapter 04 (Running Your Show)** with the new `"Next Announcement"` label and `"Use AMP while data loads"` behavior.
- Updated **Chapter 05 (Live Reads & Backup Audio)** with **Writing & Formatting Live-Read Scripts (`.txt`)**, covering supported inline markup, no-scroll line/row limits (`11–12` rows at `20px` sans), `150` WPM pacing, and phonetic readability tips.
- Updated **Chapter 08 (Troubleshooting & Safe Reset)** with `Help → Check for Updates...` and fixed the Microsoft OneDrive link.
- Updated **Chapter 02 (Installing AMP)** with the local-hydration / `"Mirror / Available offline"` note for Mac Time Machine and OS backups.

---

## v1.0.0 (Released 2026-11-30)

### Initial Public Release
- Launched the standalone **AMP Admin**, **AMP Studio**, and **AMP Live** desktop suite for macOS (Universal Apple Silicon + Intel `.dmg`) and Windows (64-bit Installer `.exe` and Portable `.zip`).
- Included real-time Live playout, Prerecord & Export packaging, visual Shows/Announcements scheduling with rotating date gates, built-in Live Read script editor and standalone pop-out windows, Admin-to-Show off-air messages, File Manager, Folder Verification, compliance `.csv`/`.xlsx` logs, and offline-first cloud-drive sync.
- Published the initial 10-chapter **AMP User Manual & Training Guide** (`v1.0`) and isolated practice packs.
