# AMPExport Online Access (Hosts & Sub-Admins)

**AMPExport** lets hosts, producers, and sub-admins access scheduled show announcements, live-read scripts, `.m3u` playlists, and ZIP packages from a web browser over Google Drive — without installing Desktop AMP or signing in to a Google account.

> **TIP:** Looking for initial Google Apps Script Bridge setup, station setup wizard steps, or friendly URL alias options? See **AMPExport Bridge Setup (Station Admins)** ([Chapter 12](index.html?chapter=11-ampexport-admin-setup)).

---

## Signing In

1. Open your station's AMPExport link (it includes `?bridgeId=...` at the end, or uses a short redirect set up by your station admin).
2. Enter your station directory email address and request a sign-in code.
3. Check your inbox for the email whose **Subject** starts with your **6-digit sign-in code** (for example, `482910 — AMPExport Sign-In Code`).
   - Each request creates its own top-level email so Gmail does not stack expired and fresh codes together.
   - Sign-in codes expire after **15 minutes**.
   - Active browser sessions stay signed in for **30 minutes** of activity.
4. Enter the 6-digit code to open AMPExport.

> **TIP:** If you lose your station link, search your email for `"AMPExport Link"` or `"AMPExport Setup Complete"`. If you open the bare address (`https://get-amp.pages.dev/AMPExport/`) on the **same browser** where you signed in before, AMPExport offers a **Resume last station on this browser** button saved in your browser's local storage (with a **Forget** button to clear it).

> **WARNING:** Do not share your sign-in code. Repeat code requests within 3 minutes trigger a cooldown pause (for both valid and unknown email addresses).

---

## Choosing Your Show & Air Date

1. Use the **Show** selector to pick your broadcast:
   - Shows are sorted by **day of week**, then **start time** (with host name and 12-hour AM/PM times/durations).
   - Your assigned shows appear at the top marked with a **`★`**.
   - Type in the search box to filter by show name, host name, or day of week.
2. Pick your **Air date** from the sub-dropdown:
   - Defaults to the **current or next** scheduled broadcast.
   - Includes the single most recent prior show (or today's ended show) plus upcoming dates in a 62-day window.

---

## Previewing, Downloading & Emailing

### Preview Tabs
- **Plan**: View your scheduled breaks and spot timing in 12-hour AM/PM format.
- **.m3u LIST**: Inspect the relative playlist order for your show package.
- **Live Reads**: Read inline live-read scripts right in the browser. While scripts load in the background, an inline **`Pulling scripts... (x / y)`** indicator tracks progress without blocking audio preview or buttons.

### Playing & Downloading Individual Spots
- Click **Preview** on any MP3 row to listen inline (clicking again toggles **Pause** and pauses other tracks).
- Use the dedicated **`MP3`**, **`.txt`**, and **`.rtf`** buttons (marked with the download icon) so your browser saves clean, readable break filenames.
- Some browsers hide the built-in `<audio>` overflow download option because embedded blob downloads lose the custom filename. Always use the row **`MP3`** button to download a spot.

### Full Show Packages
- **Download ZIP**: Builds an uncompressed (`STORE`) `.zip` package directly in your browser containing your MP3s, live-read scripts, `.m3u` playlist, and broadcast plan. No email quota is used.
- **Email ZIP**: Sends the package to your email address (subject to Gmail limits: **~18 MB** maximum attachment size and **5 export emails/hour per user**). Use **Download ZIP** for larger shows.

---

## Logging Your Export

1. After downloading or emailing your show package, click **`Log Exports`**.
2. The button transitions to **`All Breaks Logged`** with a check mark and writes a small drop file (`< 10 KB`) into `logs/remote_logs/` on Google Drive.
3. Desktop AMP merges those drop files into the station log automatically the next time **Logs** is opened (deduplicating by `entryId`).
4. The **`All Breaks Logged`** state and **`— Logged`** date marker persist in your current browser via local storage. If you click to log again from another device or after clearing browser data, Desktop AMP safely deduplicates matching entries.

---

## Sub-Admin Extras

If your station admin checked **Sub-Admin** for your profile in Desktop AMP (`Admin → People`), you can also:

- Choose any active directory member as the **Email ZIP** recipient.
- Open the **Admin** tab (the default landing view for admins and sub-admins) to:
  - Check remaining daily email quota.
  - Send or resend evergreen **Welcome Emails** (`Users — Welcome Emails` → **Send Welcome Email**).
  - Click **Dump Audit Log to Drive** to flush buffered activity lines (including login, export, and welcome-email events) into `logs/remote_logs/`. The button stays disabled whenever `0` events are buffered.

---

## Read-Only Fallback Mode

Free Gmail accounts cap total daily email recipients (~100/day). If your station hits its daily login-email cap while **Read-Only Fallback** is turned on, you can still open AMPExport to view schedules, preview audio, copy live-read scripts, and download files locally.

A banner displays: *"Read-only mode. Emailing and logging are paused."*

---

## Save AMPExport as an App (Browser-Native Install)

You can save AMPExport to your Dock, Start Menu, taskbar, or home screen as a standalone window using your browser's built-in shortcut/app tools. No app store or software install is required.

> **IMPORTANT:** Open your station's **full link** (including `?bridgeId=<YOUR_ID>`) **first**, before installing or saving the shortcut. Browser-native app shortcuts keep the full URL you were viewing when saved. A static web manifest strips query parameters like `?bridgeId=...`; if a shortcut ever opens the bare `/AMPExport/` address instead, same-browser local storage recall (**Resume last station on this browser**) works only in the same browser profile where you previously opened the station link.

### Google Chrome (Desktop — Windows & macOS)
1. Open your station's full AMPExport `?bridgeId=...` link in Chrome.
2. Open Chrome's **⋮** menu → **Cast, save, and share** → **Install page as app...** (or click the **Install** icon in the address bar if shown).
3. Name it **AMPExport** (or your station name) and confirm **Install**.

### Microsoft Edge (Desktop — Windows & macOS)
1. Open your station's full AMPExport `?bridgeId=...` link in Edge.
2. Open Edge's **⋯** menu → **Apps** → **Install this site as an app**.
3. Name it **AMPExport** (or your station name) and click **Install**.

### Apple Safari (macOS Sonoma 14 or Newer)
1. Open your station's full AMPExport `?bridgeId=...` link in Safari.
2. In the macOS menu bar, click **File** → **Add to Dock...**.
3. Keep the icon (official AMP icon) and name (**AMPExport** or your station name), then click **Add**.

### Safari (iPhone & iPad — iOS / iPadOS)
1. Open your station's full AMPExport `?bridgeId=...` link in Safari.
2. Tap the **Share** button (square with upward arrow).
3. Scroll down and tap **Add to Home Screen**.
4. Confirm the name and tap **Add**.

### Google Chrome (Android)
1. Open your station's full AMPExport `?bridgeId=...` link in Chrome.
2. Tap the **⋮** menu → **Add to Home screen** (or **Install app** if offered).
3. Confirm the name and tap **Add**.

### Other Browsers (Firefox, Older Safari, Brave, etc.)
- Browsers without a built-in standalone web-app mode cannot install AMPExport as a separate app window.
- Save your full `?bridgeId=...` link as a **Bookmark** (or drag the address-bar icon onto your Desktop to create a shortcut file) so it always opens directly to your station.
- On mobile devices, switch to **Safari** (iOS/iPadOS) or **Chrome** (Android) if you want a home-screen icon.

---

## Quick Troubleshooting

- **Ask your Admin for a valid link screen**: The URL is missing `?bridgeId=...` or contains an invalid ID. Use your station's saved link, click **Resume last station on this browser** if shown, or search email for `"AMPExport Link"`.
- **Session expired message**: After 30 minutes of inactivity (or after an admin resets the Bridge), sign in again with a fresh 6-digit email code.
- **No sign-in email received**: Check Spam/Junk, confirm your email address matches the station directory, and wait at least 3 minutes before requesting another code.
- **ZIP email rejected or missing**: Packages over **~18 MB** exceed Gmail's attachment limit. Use **Download ZIP** instead.

---

## Official Links

- **AMPExport Web App:** [https://get-amp.pages.dev/AMPExport/](https://get-amp.pages.dev/AMPExport/)
- **AMPExport Bridge Setup (Station Admins):** [Chapter 12](index.html?chapter=11-ampexport-admin-setup)
- **AMP Home & Downloads:** [https://get-amp.pages.dev/](https://get-amp.pages.dev/)
