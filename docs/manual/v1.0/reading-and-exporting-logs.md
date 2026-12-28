# Reading & Exporting Logs

Every time a host plays a spot or clicks **Log as Read**, AMP writes a timestamped entry to `logs/logs.json` for underwriting and station compliance records.

## Reviewing Recent Activity

1. Click the **Log** tab at the top of AMP (available in all three editions).
2. Review entries showing scheduled time, logged time, spot name, show, host, and asset type (**Audio** or **Script**).
3. Type in the **Filter Logs...** box or set date filters to narrow down a sponsor, show, or date range.
4. Click **Audit Missed** (toggles to **Hide Missed**) to calculate and display any scheduled spots that were missed in the selected range.

<!-- SCREENSHOT: v1.0-10-log-tab.png -->

## Exporting a Log Report

1. On the **Log** tab, filter your desired date range or search term.
2. Click **CSV** in the Log toolbar to download a spreadsheet-ready `.csv` file, or click **XLSX** to download an Excel `.xlsx` workbook.
3. Choose where to save the exported file on your computer.

<!-- SCREENSHOT: v1.0-11-log-export-controls.png -->

> **NOTE:** Exporting creates a separate report file from your filtered view. It never clears or modifies `logs/logs.json`.
