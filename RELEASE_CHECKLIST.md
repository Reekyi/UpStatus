# UpStatus 3.6.1 Official Release Checklist

## Stable artifact
- [x] Stable manifest uses version `3.6.1`, empty `preRelease`, and the official Production `upstatus` installer URL.
- [x] Production deployment guard accepts only stable `3.6.1`.
- [x] Validation enforces stable 3.6.1 while retaining the isolated Staging beta 3.6.1-beta.3.
- [x] Production artifact uses namespace `upseller` and the existing stable local-storage prefix.
- [x] Production API routes to `sa-east-1`; the generated client uses the Production publishable key and existing Production Realtime topic.
- [x] Staging beta remains on `upstatus-361-beta1` in project `akbgmmpnnpwcwgcfrltw`.
- [x] GitHub Actions `validate` passed on the final candidate head and merge commit.
- [x] Production `upstatus` is v18 ACTIVE, version `3.6.1`, source hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`.
- [x] `/health`, `/api/update-info`, served userscript version/namespace/installer URL, Production topic and regional routing verified.
- [x] No database/schema, Storage, trigger/topic, user-data or log-history changes were made by this release.

## Behavior retained from beta 3.6.1-beta.3
- [x] Realtime-first chat and reconnect catch-up.
- [x] 15-second recovery fallback only while Realtime is disconnected.
- [x] Read acknowledgement is blocked while the tab is hidden.
- [x] Favicon unread count is enlarged and readable at browser-tab size; source favicon restores at zero.
- [x] Floating launcher unread halo and @mention audio are preserved.
- [x] Existing custom-session authentication and repository privacy/authorization logic are preserved.
- [ ] Cross-user latency, read receipts, reconnect recovery and @mention audio have been verified by live browser tests from the team. Do not infer this from endpoint or CI checks.

## Rollback and isolation
- [x] Preserve Production rollback `upstatus-356-beta1` (3.5.6-beta.1).
- [x] Preserve Staging comparison `upstatus-359-beta1` (3.5.9-beta.1).
- [x] Keep Staging `upstatus-361-beta1` (3.6.1-beta.3) separate from Production.
- [x] No schema migration, new Realtime topic/trigger, table, data cleanup or Storage migration is required.
- [ ] If runtime verification fails, restore the saved pre-release Production `upstatus` source/deployment rather than changing Staging or the separate rollback/comparison functions.
