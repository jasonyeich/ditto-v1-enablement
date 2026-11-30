# Draft 06: connection checks and selective illustrations

30 November 2026. User feedback: alternate-path bookkeeping was unclear; Peer Details remains empty despite connected peers in the presence viewer; paired marker screenshots add little instructional value. New screenshots were supplied in `/Users/jason/Downloads/WinTAKScreens/NewScreens/`. This revision changes the guide, not plugin code or release approval.

## Procedure decisions

- Removed the instruction to record all other transport/cloud settings. Its purpose was to avoid attributing successful traffic to LAN when another path could carry it. That is controlled transport-test bookkeeping, not necessary for this installation procedure. Do not claim the guide's basic exchange test proves a particular transport was used.
- Removed required Peer Details inspection from LAN and server instructions. Use Connected/nonzero peer count as general status, Mesh Network to look for the device, actual exchange with the intended device, and administrator-side confirmation for the server connection. These observations serve different purposes; none proves every Windows transport works.
- Removed all screenshot placeholders and the expectation of screenshots for test results. IC10 (optional TCP listener), IC11 (matching markers) and IC12 (chat/files) are no longer capture requirements. PDL, transport and TCP screenshots explain actual controls; the verification page is text-only. Marker updates, chat, full-file receipt and optional offline recovery remain operational checks.
- The transport screenshot shows additional controls selected. Its caption states that these are example settings, not a required profile. The source does not establish working BLE or P2P WiFi on Windows.
- The TCP screenshot is only a field-location example. The address `192.168.70.20` and port `4001` are not identified as a validated TAK Server endpoint. Operators use their administrator's actual address and listener port. The prior second port example (4000) was removed to avoid competing example values.

## Peer Details implementation finding

At local plugin commit `5062a6d`, `src/plugin/ui/DittoView.xaml` binds the Peer Details list to `Peers`. `DittoStatusReader.cs` initializes that list empty and populates it only from the legacy JSON field `peers`. The normal status writer in `src/dittoservice/SyncStatusTracker.cs` emits `localPeer` and `remotePeers`, along with `peerCount`, but no legacy `peers` array. `DittoDockPane.cs` separately updates the list and presence graph.

This mismatch explains how the presence viewer and count can show peers while the details list remains empty. It is consistent with the user's observation, not a live diagnosis of the installed binary. No plugin fix was requested or made. Keep this as a separate implementation issue; it must not block completion of the operator procedure or be represented as a user configuration mistake.

## New image selections and provenance

Originals remain unchanged. Only a faithful rectangular crop or a byte-identical copy was used; no UI content was synthesized or retouched.

| Source under NewScreens | Asset | Treatment and instructional purpose |
| --- | --- | --- |
| Screenshot 2026-11-30 144433.png | assets/pdl-import-restart.png | Crop `(182, 64, 529, 228)` in source pixels, retaining the success dialog and restart instruction. Replaces IC05 placeholder. |
| Screenshot 2026-11-30 145503.png | assets/transport-settings.png | Unchanged copy. Shows Transports, LAN/discovery controls and Save; replaces IC08 placeholder. |
| Screenshot 2026-11-30 145155.png | assets/tcp-client-settings.png | Unchanged copy. Shows TCP Client, remote address/port and mesh formation fields; replaces IC09 placeholder. |

Source SHA-256 values:

- 144433: `7eb502e2cb1289c11d101e35b2c432043e44ca9fa62913e89082f04be739d5eb`
- 145503: `32f3bc3be367a4b23b960225a8c65a61d54163fc4889d6186266be73e5440b78`
- 145155: `4e6b38e3dcaa81e73c52e3d7df22635bd62b64a08dc8b772efd5a82677e033ed`

Other new captures were omitted: the map view adds little procedural help; full Sync/Advanced/Support views are more appropriate to a separate User Guide; the TCP Server capture shows disabled controls and is unnecessary for the optional diagnostic; the identity view includes a license-token preview and adds no needed setup instruction. The older connected-status crop remains an available asset but is no longer placed alongside the transport screen because it would duplicate the status instructions. Seven images are now used in the guide.

## Scope and remaining work

Earlier records (`manual-review.md`, `screenshot-review.md`, `operator-scope-review.md`) remain historical. This record supersedes their screenshot counts and mandatory capture plans; illustration selection is based on operator value, not filling every former slot. Windows version/runtime support, transport implementation, issued-release compatibility, actual Windows/ATAK/server walkthroughs and human release approval remain unresolved. Removing screenshot placeholders does not resolve these items.

## Verification

Draft 06 builds at ten pages with seven placed images and no screenshot placeholders. All ten rendered pages were visually inspected; the transport and TCP pages were reviewed at larger size, and the verification page was re-rendered after final wording cleanup. Asset, internal-reference, pagination and overflow checks pass. `npm run check` passes for all eight publications and the paired training actions; `git diff --check` passes. No live Windows/ATAK/server walkthrough or release approval was performed.
