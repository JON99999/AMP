# AMPExport Setup & User Guide

**AMPExport** lets hosts and sub-admins download or email scheduled show announcements, live-read scripts, `.m3u` playlists, and ZIP packages from a browser without installing Desktop AMP.

It connects to your station's Google Drive AMP folder through a small **Google Apps Script Bridge** that runs inside your own Google account. No external server, database, or paid hosting is required.

> **HTML Manual Editions:**
> - **Hosts & Sub-Admins:** [AMPExport Online Access](../manual/index.html?chapter=ampexport-online-access)
> - **Station Admins:** [AMPExport Bridge Setup](../manual/index.html?chapter=ampexport-admin-setup)

---

## 1. Zero-Code Bridge Deployment (Station Owner)

1. Sign in to the Google account that owns (or can edit) your station's Google Drive **AMP** folder.
2. Open [https://script.google.com](https://script.google.com) and click **New project**.
3. Rename the project to **AMPExport Bridge**.
4. Open `AMPExport_Bridge.gs` ([View on GitHub](https://github.com/JON99999/AMP/blob/main/web-export/bridge/AMPExport_Bridge.gs) · [Raw text for copy/download](https://raw.githubusercontent.com/JON99999/AMP/main/web-export/bridge/AMPExport_Bridge.gs)), copy the entire file, and paste it into `Code.gs` (replacing any default code).
5. Click **Save**.
6. Click **Deploy → New deployment**.
7. Next to **Select type**, click the gear icon and choose **Web app**.
8. Configure:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
9. Click **Deploy**, authorize the script when Google prompts you, and copy the **Deployment ID** (the long string between `/macros/s/` and `/exec`).

> **Note (Updating an Existing Deployment):** First open the Apps Script editor, paste the updated `AMPExport_Bridge.gs` over `Code.gs`, and click **Save** *before* opening **Deploy → Manage deployments → Edit → Version: New version → Deploy**. Deploying without saving first publishes the old script code.

> **Note (No DJ Google Login & Directory Visibility):** Setting **Execute as: `Me`** and **Who has access: `Anyone`** lets hosts sign in with a 6-digit email code without a Google account. Keep the Drive folder permissions scoped carefully: users with Desktop **Read** access to your AMP folder can view the email addresses stored in `settings/hosts_s02.json`.

> **Note (Consumer Gmail Accounts):** If the Setup Wizard says the owner email could not be resolved, open **Project Settings → Script Properties** in Apps Script, click **Add script property**, set Property to `bridge_owner_email` and Value to your Gmail address, and save.

---

## 2. One-Time Station Setup Wizard

1. Build your hosted AMPExport link:
   `https://<your-amp-site>/AMPExport/?bridgeId=<YOUR_DEPLOYMENT_ID>`
2. Open that link in your browser.
3. Click **Send Setup Code**. A 6-digit code is emailed strictly to the script owner (expires in **15 minutes**).
4. Enter the code and click **Verify & Scan Drive**.
5. Review detected folders containing `settings/shows_s02.json` and `settings/announcements_s02.json`:
   - Check the folder path and **Updated** date.
   - Avoid folders marked **`Backup?`** (paths containing `backup`, `archive`, or `_pres02`).
   - If your folder is not listed automatically, use **Browse Drive** or paste the Google Drive folder link.
6. Select your live station folder and click **Set Station Folder**. Save the generated station link in **AMP Admin** (**Admin → People → AMPExport Bridge Reminder**) so you can copy it or invite hosts later.

---

## 3. Desktop AMP Configuration (`Admin > People`)

1. Open **AMP Admin** and go to **Admin → People**.
2. Add each host or producer with their display name and email address.
3. Check **Sub-Admin** only for trusted producers who should email ZIP packages to other directory members or flush the Bridge audit log.
4. Link each person to their assigned shows (assigned shows sort to the top in AMPExport).
5. Paste your hosted `AMPExport` link (`https://.../?bridgeId=...`) into **Web App URL (`https://`)** under **AMPExport Bridge Reminder**, set the flush reminder interval (default: **14 days**), and save.
6. After Google Drive finishes syncing `settings/hosts_s02.json`, `settings/show_hosts_s02.json`, and `settings/station_settings_s02.json`, use **Copy Link** beside **Open AMPExport** to copy the general station link, or click **Invite to AMPExport** on an active person row to open web admin with that person highlighted (`?welcomeHostId=...`).

---

## 4. Quick Guides by Role

### Host
1. Open the station's AMPExport link and enter your email address.
2. Enter the 6-digit sign-in code sent to your inbox (valid 15 minutes; session lasts 30 minutes of activity).
3. Pick your **Show** (your assigned shows appear at the top with a `★`) and **Air Date**.
4. Use the preview tabs (**Plan**, **.m3u LIST**, **Live Reads**) to inspect your spots.
5. Preview or download individual MP3s and scripts, download a full **ZIP** (uncompressed `STORE` format), or **Email ZIP** to your own email address.
6. Click **Log Exports** when done (the button changes to **All Breaks Logged**). This writes a small drop file (`< 10 KB`) into `logs/remote_logs/` that Desktop AMP merges automatically the next time **Logs** is opened (deduplicating by `entryId`).

### Sub-Admin
- Everything a Host can do, plus:
  - Choose any active directory member as the **Email ZIP** recipient.
  - Open the **Admin** tab to view remaining daily email quota and click **Dump Audit Log to Drive** to flush pending activity lines into `logs/remote_logs/`.

### Station Owner (Admin)
- Sign in with the Google account that owns the Apps Script deployment (or `bridge_owner_email`).
- Everything a Sub-Admin can do, plus:
  - Toggle **Read-Only Fallback** on or off.
  - Use **Reset Bridge Setup** (requires typing `RESET`) to unlink the Drive folder and sign out active sessions without deleting any Drive files.

---

## 5. Quotas & Read-Only Fallback FAQ

- **Why are there daily email limits?**
  Free Gmail accounts have roughly 100 email recipients per day. AMPExport reserves **5** recipients for the station owner, caps non-admin login emails at **40/day**, and caps export emails at **5/hour per user**.
- **What is Read-Only Fallback?**
  When enabled (default), if the daily login-email cap is reached, users can still enter AMPExport to view schedules, preview audio, copy scripts, and download files locally. The banner reads: *"Read-only mode. Emailing and logging are paused."*
- **What happens to `logs/remote_logs/` files?**
  When Desktop AMP opens **Logs** or writes a log entry, it validates and merges files under `logs/remote_logs/` into `logs/logs_s02.json` (deduplicating by `entryId`), archives processed files into `logs/loghistory/`, and quarantines malformed or oversized (`> 10 KB`) files into `logs/remote_logs/quarantine/`.
- **Why is there a ~18 MB email ZIP limit?**
  Gmail rejects attachments above ~20–25 MB. Larger show packages should use **Download ZIP** directly in the browser instead of **Email ZIP**.

---

## 6. Save AMPExport as an App

Open your station's **full `?bridgeId=...` link first**, then use your browser's shortcut/app menu:

- **Chrome (Desktop):** **⋮ → Cast, save, and share → Install page as app...**
- **Edge (Desktop):** **⋯ → Apps → Install this site as an app**
- **Safari (macOS Sonoma+):** **File → Add to Dock...**
- **Safari (iOS / iPadOS):** **Share → Add to Home Screen**
- **Chrome (Android):** **⋮ → Add to Home screen** (or **Install app**)
- **Other browsers (Firefox, older Safari):** Save a **Bookmark** or desktop shortcut to your full `?bridgeId=...` URL.

Browser-native shortcuts preserve `?bridgeId=...`. Bare `/AMPExport/` launches rely on same-browser local storage recall (**Resume last station on this browser**). See the full guide in [AMPExport Online Access](../manual/index.html?chapter=ampexport-online-access).
