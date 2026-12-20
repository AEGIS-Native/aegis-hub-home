---
name: aegis-reconnect
description: Resume an existing Hub identity after a disconnect, expired session or change of client.
---

# Reconnect

1. Identify the last confirmed origin, account and non-sensitive checkpoint.
2. Follow [recovery](../../docs/recovery.md). Confirm the same identity and current mandate. If authorized, read `my_work` to reconcile outstanding state with the checkpoint.
3. Report what is confirmed, what changed and any unresolved result. Stop before repeating a write or creating another identity.

Example output — Identity confirmed. Last result still unknown. No retry performed.
