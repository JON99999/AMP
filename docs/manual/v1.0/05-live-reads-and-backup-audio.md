# Live Reads & Backup Audio

Live reads open a distraction-free script window so you can read announcements comfortably on the air and log them with a single click.

## Reading a Live Script On Air

1. On the **Player** tab, click the **Script** / **Read Now** button on a live-read spot.
2. The **Live Read** pop-out window opens with large, easy-to-read script text and a live **Logged Time** field.
3. Read the script into your microphone.
4. Click **Log as Read** when you finish (or click **Close** to exit without logging).
5. The pop-out closes automatically, logs the read, and updates the card status to **Read [time]**.

<!-- SCREENSHOT: v1.0-07-live-read-popout.png -->

> **TIP:** You can move or resize the **Live Read** pop-out window to sit cleanly beside your playlist or mixer software, or edit **Logged Time** if you are logging a read shortly after saying it.

## Using Backup MP3 Audio Instead of Reading Live

Some live-read spots include a prerecorded backup MP3 in case you are coughing, stepping away, or running tight on time.

1. Open the spot in the **Live Read** pop-out window.
2. Instead of reading aloud, click **Play mp3**.
3. The pop-out closes, the backup MP3 plays automatically on the **Player** card, and AMP logs the spot as **Played [time]**.

<!-- SCREENSHOT: v1.0-08-spot-logged-complete.png -->

> **NOTE:** If a spot does not have a backup MP3 attached, the **Play mp3** button is hidden.

## Writing & Formatting Live-Read Scripts (`.txt`)

You can write live-read scripts directly inside **AMP Admin** using the **Copy Editor** (`.txt` / `.md`), or prepare plain-text `.txt` files externally and upload them through **Calendar → Files**.

- **File Format & Placement**: Save scripts as flat UTF-8 `.txt` files (LF line endings, clean filenames with no trailing spaces before `.txt`) inside `media_announcements/`, then schedule them via **Calendar → Announcements**.
- **Supported Inline Formatting**: Use `**bold**`, `*italic*`, `***bold+italic***`, and `__underline__` for on-air emphasis. Avoid block Markdown (`#` headings, `- ` bullet lists, `> ` blockquotes, or `[text](url)` links), which appear as raw characters in `.txt` scripts.
- **Format Header Comment**: If a `.txt` script uses inline formatting symbols, AMP's Copy Editor automatically prepends a hidden `<!-- ... -->` note on Line 1 so external text editors explain the symbols while the **Live Read** pop-out hides the comment from hosts and word-count estimates.
- **No-Scroll Screen Budget (Default `20px` Sans)**: At the default `20px` **Inter / System Sans** setting, the pop-out window fits roughly **55 characters per wrapped line** and up to **11 visual rows** without scrolling across Windows and macOS (**12 rows** on macOS). Every blank line takes one full row, so use single line breaks between beats on longer reads (`70+` words).
- **Read-Time Pacing & On-Air Readability**: Aim for roughly **35–97 words** (`0m15s`–`0m40s` at the default `150` WPM estimate, rounded up to the nearest 5 seconds). Break copy into 3–4 short beats, bold the first 1–3 words of each beat for quick eye-tracking, spell out web addresses phonetically (e.g., `EXAMPLE-dot-ORG SLASH DONATE`), and add `***(pro-NUN-see-AY-shun)***` cues only for unfamiliar names or terms.

