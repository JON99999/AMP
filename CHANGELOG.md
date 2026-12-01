# AMP (Announcement Media Player) Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-11-30

### Initial Public Release
- **Cross-Platform Triple-Edition Desktop Suite**:
  - Ships `AMP Admin`, `AMP Live` (compact `250px` broadcast console), and `AMP Studio` (pre-record & export workstation) with isolated runtime profiles and shared station settings so all three editions can run side-by-side.
  - Packaged as Universal macOS `.dmg` installers (native Apple Silicon `arm64` + Intel `x64`, macOS 12+) and Windows 64-bit Installer (`.exe`) and Portable (`.zip`) builds (Windows 10/11).
- **Broadcast Playback, Pre-Recording, & Show Export**:
  - Real-time `Live` playout queue with audio pre-caching, waveforms, active `Now` window tracking, show transition spacers, and automatic `Up Next` show promo cards.
  - `Prerecord` mode for retrieving, playing, reading, and logging announcements for future shows, plus `Export` packaging with sequenced audio/script files and `.m3u` playlists (including Evergreen fallback show assembly).
- **Visual Scheduling, Time-Gated Rotation, & Auditing**:
  - Weekly `Shows` grid and `Announcements` scheduler supporting Weekday/Hour Grid, Hourly, and One-Time rules in 12-hour AM/PM format.
  - Date-gated campaigns with a 2-month visual calendar picker, sequential multi-item track/script rotation, non-destructive gate/track inactivation, and automated `Issues` gap/overlap/overreach auditing.
- **Built-In Live Read Copy Editor & Standalone Pop-Out Windows**:
  - Built-in `.txt`/`.md` script editor with rich formatting, automatic WPM read-time estimation, and station-wide default font family and size controls.
  - Standalone native Electron pop-out windows for Live Reads (with zoom, timer, optional Backup MP3 playback, and one-click logging) and Admin/Show Notices.
- **Admin-to-Show Off-Air Messages (`Msgs`) & Version Notices**:
  - Station-wide launch notices and show-targeted off-air messages (`DO NOT READ ON AIR`), `Read (x/N)` acknowledgement stats, `"Only show once"` auto-archiving, new-show exclusion for older open-ended notices, and built-in version-update alerts.
- **File Manager, Folder Verification, Compliance Logs, & Storage Resilience**:
  - `File Manager` with schedule usage counts and `Archive`/`Delete` undo, plus `Folder Verification` for detecting and merging stranded show/evergreen folders.
  - Filterable broadcast logs with `.csv` and `.xlsx` export, unified optional `Computer ID` workstation logging (`Personal`/`Shared`, edition-aligned defaults), Light/Dark themes, low-CPU Disable Animations toggle, atomic saves with rolling `settings/backups/`, Admin-gated `"Try a Backup"` recovery, and cloud-drive slow-sync/offline resilience.
