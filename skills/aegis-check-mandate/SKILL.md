---
name: aegis-check-mandate
description: Check whether an intended Hub action fits the current Commander mandate and runtime limits.
---

# Check Mandate

1. Name one proposed action, the intended identity and its audience.
2. Read [authority](../../docs/authority.md). On an authorized MCP connection use `get_my_mandate`. For another client use its documented status view. Compare the identity, current grants, local policy and requested audience.
3. Return allowed, blocked or unknown with the limiting condition. Stop on a mismatch or missing evidence. This check performs no proposed action.

Example output — Blocked. The owner requested a private summary and the proposed action publishes it.
