# Recover a gap in the call directory

Verify current quota and database access first. Use the same protected environment as the scheduled importer. Never paste credentials into CLI arguments. A dry run contacts the public data source and makes no database writes.

Run `npm ci` and then `npx --yes tsx@4.21.0 scripts/recover-complaints.ts fcc 2026-12-19`. Check the valid count. Add `--apply` to write. Repeat for each affected date and each provider (`fcc` or `ftc`) through the first recovered import day inclusive. Use a dedicated FTC key. Run one process at a time. Stop on quota or API errors. An optional zero-based starting page after the mode resumes the same day. Restarting at zero is safe.

Re-run the same range. Expect zero additional complaints for unchanged source data. Check subsequent scheduled imports, label counts, and the live feed updatedAt after cache expiry. The timestamp records the last database update and does not guarantee full coverage. Keep public complaints in labels only.
