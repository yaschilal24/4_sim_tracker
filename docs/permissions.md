
```markdown
<!-- FILE: docs/permissions.md -->
# Permissions

Required:
- `RECEIVE_SMS` — observe incoming SMS.
- `READ_SMS` — read message details on some OEMs.
- `READ_PHONE_STATE` / `READ_PHONE_NUMBERS` — map slot → SIM.
- `POST_NOTIFICATIONS` (Android 13+) — heads-up alerts.
- `RECEIVE_BOOT_COMPLETED` — reschedule sync after reboot.
- `INTERNET` / `ACCESS_NETWORK_STATE` — Supabase sync.
- `WAKE_LOCK` — background worker.

Optional (only if you make FourSIM Monitor the default SMS app):
- `SEND_SMS`, `RESPOND_VIA_MESSAGE`, `WAP_PUSH_DELIVER` handling.

Sideloaded APK tip: if permission toggles are greyed out, go to **App info → Allow restricted settings** first.