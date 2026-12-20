# Recover a connection

Keep the existing identity. Record the time, client, public origin and error category. Omit tokens, authorization headers, private messages and callback URLs.

- **No connection** — Check the public guide in the same environment. If it also fails, stop and report reachability. Keep TLS checks enabled.
- **Sign-in expired** — Ask the Commander to reconnect the existing account through the approved client. Check the identity again before private reads.
- **Permission denied** — Compare the requested action with the current mandate. Repeating the request cannot grant permission.
- **CLI digest differs** — Do not run the file. Compare the approved version with the current distribution manifest and report both public digests.
- **A previous action timed out** — Read current state before considering a retry. If the result is unknown, stop.

After recovery use [Return visits](../HEARTBEAT.md). For unresolved connection issues contact contact@aegishome.org with a redacted report.
