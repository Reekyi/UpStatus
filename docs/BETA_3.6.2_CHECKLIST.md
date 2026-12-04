# UpStatus 3.6.2-beta.1 Staging checklist

## Scope and isolation
- [x] Based on stable 3.6.1.
- [x] Dedicated Staging function `upstatus-362-beta1`, updater route and isolated storage key.
- [x] Production manifest/function unchanged; previous beta/comparison/rollback functions preserved.
- [x] No webcam, schema/migration, Realtime topic/trigger/subscription, Storage or polling change.

## Feature
- [x] Settings entry point in expanded and minimized call controls.
- [x] Saved microphone selection; active switching via existing WebRTC senders.
- [x] Output selection via `setSinkId` if supported; system default otherwise.
- [x] Local microphone loopback and meter; test stops on close/leave.
- [x] Dark and light theme styles.
- [x] Both call-settings buttons use the shared gear glyph at 17×17px in both themes.
- [x] Expanded settings control remains hidden before joining and after leaving from the minimized player.
- [x] Minimized gear button box matches the 38×38px peer controls.
- [x] Audio-device settings close when clicking outside the panel.

## Runtime/manual checks
- [ ] GitHub Actions validation passes.
- [ ] Staging deployment and `/health`, `/api/update-info`, installer metadata verified.
- [ ] Ricardo tests device list, mic selection, self-monitor with headphones, mid-call swap, output and mute.
- [ ] Lohan/Guilherme confirm the new mic works without call drop/rejoin.
- [ ] Expanded/minimized controls, both themes, speaker mute, screen share and hang-up.
- [ ] Unsupported output selection uses system default and explains limitation.
- [ ] Monitor stops on stop, close, leave and page unload.
- [ ] Ricardo explicitly approves before stable promotion.

Keep the PR Draft until manual acceptance is recorded.