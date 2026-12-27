# Petal

Unzip the project. The public app is in dist. No package installation, API key or database is required.

## Vercel

Put the extracted files in a Git repository with vercel.json at its root. Import that repository into Vercel as a static project (Other). Leave the build command empty and use dist as the output directory. Alternatively, run `npx vercel --prod` in the folder containing vercel.json and follow the prompts.

## iPhone

Open the production URL in Safari. Tap Share → Add to Home Screen and open Petal from its icon before entering any data. Keep using the same icon and address. The app caches its files after the initial online load. For a local desktop preview, run `python -m http.server 8000 --directory dist` and open http://localhost:8000.

## Daily use

1. Set the opening Cash and UPI balances. Each should represent a separate pool of funds. Count the UPI-linked bank balance once.
2. Set a budget for the current month. Each month has its own limit.
3. Tap + to record an expense, income or transfer. A transfer only moves the tracked amount between balances. Petal cannot send money or read bank transactions.
4. Tap a transaction to edit or delete it. Negative balances are allowed so you can backfill earlier income later.
5. Use Activity to search a month, or Reports to export that month as CSV. Transfers and opening amounts are excluded from income and spending totals.

## Backups

Use Settings → Save backup regularly. Save the JSON file somewhere private. To migrate, use Restore from a Petal backup on the new device. Restoring replaces the current records. CSV reports cannot be restored. Records and backups are unencrypted. There is no account or cloud sync. Clearing browser data, changing the site address or removing the installed app can make entries unavailable.
