# AMPExport Bridge Setup (Station Admins)

This chapter is for **station owners and administrators** connecting a Google Drive AMP folder to **AMPExport** via a free Google Apps Script web app (**AMPExport Bridge**). No external server, database, or paid hosting is required.

> **TIP:** Sending documentation to hosts, DJs, or sub-admins? Share the non-admin guide instead: [AMPExport Online Access (Hosts & Sub-Admins)](index.html?chapter=ampexport-online-access).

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

> **IMPORTANT (Updating an Existing Deployment):** Always paste the updated `AMPExport_Bridge.gs` over `Code.gs` and click **Save** *before* opening **Deploy → Manage deployments → Edit → Version: New version → Deploy**. Deploying without saving first republishes the old script code.

> **WARNING (Directory Privacy):** Setting **Execute as: `Me`** and **Who has access: `Anyone`** lets hosts sign in with a 6-digit email code without a Google account. Scope Google Drive folder sharing carefully: anyone with Desktop **Read** access to your AMP folder can view the email addresses stored in `settings/hosts_s02.json`.

> **TIP (Consumer Gmail Accounts):** If the Setup Wizard says the owner email could not be resolved, open **Project Settings → Script Properties** in Apps Script, add `bridge_owner_email` set to your Gmail address, and save.

---

## 2. One-Time Station Setup Wizard

You can start setup in either of two ways:

- Open [https://get-amp.pages.dev/AMPExport/](https://get-amp.pages.dev/AMPExport/), click **First-Time Admin Setup**, paste your bare **Deployment ID** (`AKfycb...`) or full `/exec` URL, and click **Open Setup**.
- Or open the full URL directly: `https://<your-amp-site>/AMPExport/?bridgeId=<YOUR_DEPLOYMENT_ID>`

Then complete the wizard:

1. Click **Send Setup Code**. A 6-digit code is emailed strictly to the script owner (expires in **15 minutes**; the code appears in the email **Subject** line).
2. Enter the code and click **Verify & Scan Drive**.
3. Review detected folders containing `settings/shows_s02.json` and `settings/announcements_s02.json`:
   - Check the folder path and **Updated** date.
   - Avoid folders marked **`Backup?`** (paths containing `backup`, `archive`, or `_pres02`).
   - If your folder is not listed automatically, use **Browse Drive** or paste the Google Drive folder link.
4. Select your live station folder and click **Set Station Folder** (button shows **Setting Folder...** while saving).
5. On the **Station folder set** confirmation screen:
   - Check your owner inbox for **`AMPExport Setup Complete — <folder name>`** containing the Drive folder name, folder path, and shareable station link.
   - Click **Copy Link** to copy your full `?bridgeId=...` URL (the button switches to **Link Copied**).
   - Save that link in **AMP Admin** (**Admin → People → AMPExport Bridge Reminder**) so you can copy it or invite hosts later.
   - Click **Continue to Sign In**.

---

## 3. Desktop AMP Configuration (`Admin → People`)

1. Open **AMP Admin** and go to **Admin → People**.
2. Add each host or producer with their display name and email address.
3. Check **Sub-Admin** only for trusted producers who should email ZIP packages to other directory members, send Welcome Emails, or flush the Bridge audit log.
4. Link each person to their assigned shows (assigned shows sort to the top in AMPExport with a `★`).
5. Paste your hosted `AMPExport` link (or your friendly station alias below) into the **Web App URL (`https://`)** field under **AMPExport Bridge Reminder**, set the flush reminder interval (default: **14 days**), and save.
6. After saving changes (and waiting for Google Drive to sync `settings/hosts_s02.json`, `settings/show_hosts_s02.json`, and `settings/station_settings_s02.json`):
   - Click **Copy Link** beside **Open AMPExport** to copy your general station URL for sharing with anyone.
   - On any **active** person row, click **Invite to AMPExport** to open the AMPExport web admin with that person pre-highlighted (`?welcomeHostId=...`) so you can send their welcome email from the browser. (Desktop AMP does not send email directly; **Invite to AMPExport** is hidden for inactive entries until reenabled.)

---

## 4. Friendly URL Alias Options

The full AMPExport link (`https://get-amp.pages.dev/AMPExport/?bridgeId=AKfycb...`) is long and hard to remember. Choose any zero-cost option below to give hosts a cleaner address:

### Option 1: Station-Owned Redirect (Recommended)
- Create a short path on your station's own website or DNS host (for example, `https://yourstation.org/export` or `export.yourstation.org`) that issues a `302` or `307` redirect to your full `?bridgeId=...` URL.
- **Pros:** Branded, easy to say on air or in email, never expires, and lets you swap Deployment IDs behind the scenes without re-sending links.
- **Cons:** Requires access to your station's web host, WordPress/Squarespace redirect rules, or DNS panel.

### Option 2: Opt-In Cloudflare Pages Alias (`docs/_redirects`)
- If you self-host your own fork of the AMP static site on Cloudflare Pages, you can add a `_redirects` file inside `docs/` mapping a short path (for example, `/go  /AMPExport/?bridgeId=<ID>  302`) to your deployment.
- **Note:** No `docs/_redirects` file is enabled by default in the official `get-amp.pages.dev` site, because the shared site serves multiple independent stations.
- **Pros:** No separate web host needed when self-hosting.
- **Cons:** Hardcodes one station's Bridge ID in your repository; keep forks private if you prefer not to publish your Deployment ID.

### Option 3: Third-Party URL Shortener (Bitly, TinyURL, etc.)
- Shorten the full `?bridgeId=...` URL using an external shortening service.
- **Pros:** Works in minutes with no website access.
- **Cons:** Depends on a third-party vendor (link-rot, rate limits, ad/interstitial pages on some free tiers, and reduced user trust because the destination domain is hidden). Always inspect whether free tiers allow changing the target later.

### Option 4: Friendly Link Text, Bookmarks & Shortcuts
- Send clean clickable link text in emails (for example, `[Open Station AMPExport](https://get-amp.pages.dev/AMPExport/?bridgeId=...)`) and encourage DJs to save it as a browser **Bookmark** or install it via Chrome, Edge, or Safari **Add to Dock / Add to Home Screen** (see [AMPExport Online Access (Hosts & Sub-Admins)](index.html?chapter=ampexport-online-access)).
- **Pros:** Zero setup, works with any host, and preserves the exact `?bridgeId=...` URL.
- **Cons:** Still shows the long URL when copied as plain text or printed.

---

## 5. Owner & Admin Controls (`Admin` Tab)

When an **admin** or **sub-admin** signs in, AMPExport lands directly on the **Admin** tab:

- **Users — Welcome Emails** (`admin` & `sub_admin`): Displays active directory members from `hosts_s02.json`. When opened via Desktop **Invite to AMPExport** (`?welcomeHostId=...`), the matching row scrolls into view highlighted as **Selected from AMP** (with a **Clear** button; no email is sent automatically). Click **Send Welcome Email** to send a plain-text **`AMPExport Link`** email containing your station URL, optional Admin contact info, and the non-admin help link. Buttons re-enable immediately so you can resend anytime.
- **Audit Log Flush** (`admin` & `sub_admin`): Displays the number of buffered events (`auditLineCount` + `roFallbackCount`, including welcome-email `'wl'` events). Click **Dump Audit Log to Drive** to write drop files into `logs/remote_logs/`. The button is disabled when `0` events are buffered.
- **Read-Only Fallback** (`admin` only): Segmented **On / Off** toggle controlling whether hosts can still browse schedules and download locally after the daily login-email cap is reached.
- **Reset Bridge Setup** (`admin` only): Requires typing **`RESET`** to enable **Confirm Reset**. Clears the linked station folder ID and signs out all active sessions without deleting any Google Drive files.

---

## 6. Quotas, Email Limits & `logs/remote_logs/` FAQ

- **Why are there daily email limits?**
  Free Gmail accounts have roughly 100 email recipients per day. AMPExport reserves **5** recipients for the station owner, caps non-admin login emails at **40/day**, and caps export emails at **5/hour per user**.
- **What is Read-Only Fallback?**
  When enabled (default), if the daily login-email cap is reached, users can still enter AMPExport to view schedules, preview audio, copy scripts, and download files locally. The banner reads: *"Read-only mode. Emailing and logging are paused."*
- **What happens to `logs/remote_logs/` files?**
  When Desktop AMP opens **Logs** or writes a log entry, it validates and merges files under `logs/remote_logs/` into `logs/logs_s02.json` (deduplicating by `entryId`), archives processed files into `logs/loghistory/`, and quarantines malformed or oversized (`> 10 KB`) files into `logs/remote_logs/quarantine/`.
- **Why is there a ~18 MB email ZIP limit?**
  Gmail rejects attachments above ~20–25 MB. Larger show packages should use **Download ZIP** directly in the browser instead of **Email ZIP**.

---

## Official Links

- [AMPExport Online Access (Hosts & Sub-Admins)](index.html?chapter=ampexport-online-access)
- **AMPExport Web App:** [https://get-amp.pages.dev/AMPExport/](https://get-amp.pages.dev/AMPExport/)
- **AMP Home & Downloads:** [https://get-amp.pages.dev/](https://get-amp.pages.dev/)
