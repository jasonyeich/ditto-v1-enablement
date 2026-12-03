# Review record

## Draft and scope

- Review Draft 01, 3 December 2026. Requested by Jason as the start of a user guide for the enablement repository, with fictional data in screenshots and QR codes.
- Target source: `dto-tactical-license` commit `6e5eeacbeb243b77e955988b0b3b17a93a5128f7`, package version 2.0.0. The application checkout had unrelated local changes; they were not edited. Bundle startup guidance was also checked against the current working-tree `bundle/README.md` and `bundle/run/compose.yml`; the bundle README had a pre-existing local modification and must be compared with the final delivered bundle.
- Audience: operator who imports/creates organization licenses and creates, checks and distributes PDL artifacts. OLT procurement and product-specific device setup remain with the issuer and consuming product documentation.
- New authored publication; no frozen migration baseline applies. Shared publishing tools and themes are unchanged.

## Evidence and editorial decisions

Application paths below are relative to `dto-tactical-license`.

| Topic | Evidence |
| --- | --- |
| Screen structure and first-start workflow | `README.md`, `web/README.md`, `docs/USER_MANUAL.md`; checked against route implementations and captured UI |
| Bundle startup and data mount | Working-tree `bundle/README.md`, `bundle/run/compose.yml` |
| ODL create/import/active selection/removal | `web/app/(authed)/odls/`, `web/lib/repo.ts`, `web/lib/db.ts`, `web/lib/crypto/odl.ts` |
| PDL identity fields and clone prefills | `web/app/(authed)/pdls/new/`, `web/lib/types.ts`, `web/lib/crypto/pdl.ts` |
| Quick QR creates a new identity | `web/app/(authed)/quick-qr/page.tsx` |
| QR passcodes and exports | `web/lib/crypto/qr.ts`, `web/components/DetailBody.tsx`, `web/lib/brandedQr.ts`, `web/app/api/pdls/[id]/` |
| Inspector behavior and limitations | `web/app/(authed)/inspect/`, `web/lib/crypto/pdl.ts`, `web/lib/crypto/qr-decode.ts` |
| Refresh uses source ODL and preserves identity | `web/app/(authed)/pdls/[id]/refresh/page.tsx` |
| Activity is derived, deployed is manual | `web/app/(authed)/log/page.tsx`, `web/app/(authed)/pdls/actions.ts`, `web/lib/repo.ts` |
| Disabled maintenance controls | `web/app/(authed)/settings/page.tsx` |

The existing manual and some inline source comments are stale. This draft follows implementation for branded PNG export and QR encryption (both implemented), derived Activity (not an append-only audit trail), and Refresh Token (reuses the existing ODL token rather than acquiring an OLT). It does not repeat claims that OnlineAuth artifacts can never contain secrets, that arbitrary separately generated identities form one mesh, or that successful structural/CRC checks prove entitlement. It avoids promising automatic delivery, remote revocation or device updates.

Backup guidance stops the service and copies the complete data directory rather than copying a live SQLite main file. No destructive password-reset commands are included.

## Pending human validation

- Walk through the final delivered 2.0.0 container and bundle on each supported host platform; screenshots here are from the source-driven development server, not release-container qualification.
- Verify SharedKey import, QR scanning, `.pref` import and refreshed-artifact installation on the intended ATAK/WinTAK versions. Verify encrypted QR compatibility before recommending it for those versions.
- Have the deployment owner review OIDC/OnlineAuth/group-selection language and expected client behavior, especially login and offline-session policy.
- Confirm the final product term for PDL; this application expands it as Peer Ditto License, while other enablement product documents may use Portable Ditto License.
- Confirm operator support contact, approved distribution channel and intended issuer/operator separation for ODL creation.
- Review printed screenshot readability, content and release suitability. No named reviewer, content acceptance or distribution approval is recorded.

Build and visual verification are separate from these pending acceptance items.

## Follow-up: remote access and managed delivery

On 3 December 2026, Jason requested explicit remote-access guidance, clearer file/passcode handoff wording, and a brief MDM distribution note naming Watchtower. The guide now describes automatic PDL file placement through MDM, with target-specific import settings and a representative-device check; it does not imply a direct License Manager/Watchtower integration or verified fleet activation. Watchtower was the example supplied by Jason; the existing application manual's “Push via MDM” section corroborates the generic file-delivery workflow.

Remote access uses HTTPS at a reverse proxy, a trusted certificate, an isolated backend port, encryption across host-to-host backend links, individual authentication/MFA and restricted operator access. This follows the bundle's loopback/proxy guidance and [OWASP's TLS guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html), [web-service security guidance](https://cheatsheetseries.owasp.org/cheatsheets/Web_Service_Security_Cheat_Sheet.html) and [authentication patterns](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Patterns_Cheat_Sheet.html). These are deployment recommendations, not a tested proxy configuration. File handoff now gives concrete examples: managed device delivery or a recipient-restricted file link, with a protected QR's passcode supplied through another method such as a phone call.

## Verification on 3 December 2026

- Built all thirteen catalog outputs after registering the publication; generated the License Manager PDF as 13 Letter pages with seven screenshots. No shared tool or theme changes were required.
- `npm run check` passed for the full catalog, including links, assets, page references, freshness, overflow checks and the existing training action checks. `git diff --check` passed.
- Rendered all thirteen guide PDF pages to PNG for visual inspection; adjusted the contents column widths, appendix heading, screenshot heights and navigation spacing for the printed layout.
- Decoded the QR directly from the saved-detail screenshot and confirmed that its token decodes to the documentation warning recorded in `assets/README.md`.
- Reproducible demo seed and capture helpers are included. The seed refuses to modify an existing database. No application repository edits, commits, pushes or PRs were made as part of this guide draft.
