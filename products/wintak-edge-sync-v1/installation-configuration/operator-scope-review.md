# Draft 05: operator scope and remaining review work

30 November 2026. Requested scope: WPK installation, Shared Key PDL activation, LAN connection, optional Ditto TAK Server TCP connection and verification. Remove legacy EXE installation/removal, generic update instructions and OIDC/browser/mesh-selection procedures. Big Peer connectivity and Shared Key + OIDC authentication are distinct concepts; no dependency between them is asserted by this procedure.

The operator guide no longer carries repository commentary or the editorial capture/approval checklist. These remain here for authoring and release review. Removing a topic from scope does not validate its behavior or resolve the associated technical questions. Existing reviews remain historical evidence, not current procedure.

IC03 (updates) and IC06 (OIDC/browser/mesh selection) are retired from this edition. IC07's no-peer evidence is still needed for Shared Key activation; the check is now part of the PDL page. Retained image captions describe operator-visible states; capture IDs remain in source comments and the authoring records.

## Open items preserved from Draft 04

Review: validate intended identity types, expiration, sign-in failure, and renewal/replacement. Logout is currently marked Not Implemented; do not rely on it for identity changes.

Review: independently verify discovery controls on Windows. If discovery fails, the optional ATAK TCP diagnostic is on page [[page:tcp-diagnostic]]. Continue with content verification on page [[page:verify-exchange]].

Review: validate the issued WinTAK/server-plugin combination and mesh formation behavior. Complete server installation and listener configuration using the TAK Server Installation and Configuration Guide.

Review: the Microsoft download page now marks .NET 8 out of support. Confirm the approved runtime and plugin upgrade plan before publication; a newer major runtime alone is not a verified replacement for this net8.0 service. Capture the standalone runtime installer for the release walkthrough.

Review: test both directions on the issued releases. Confirm any mesh-derived port and the behavior of Star (Direct Only) alongside other enabled transports before recommending it.

## Previous capture and release checklist (historical scope)

<!-- page: capture-record | wintak -->

# 7 Capture and validation record

Use this record during the walkthrough. Retain useful supplied captures and replace remaining screenshot slots with evidence from the agreed release.

:::panel 246

### Capture plan

| Capture | Evidence |
| --- | --- |
| IC01–IC03 | Import success and Ditto toolbar captured; WPK drop/trust and update prompts still needed. |
| IC04–IC07 | License Required captured; file picker, PDL success/restart, sign-in/mesh selection and no-peer state still needed. |
| IC08–IC10 | LAN settings, TAK Server client endpoint, optional ATAK TCP diagnostic settings still needed. |
| IC11–IC12 | Two-way marker updates, chat replies, and complete files. |

Record tester/date, Windows and WinTAK versions, both plugin versions, identity type/group, endpoint addresses/ports, tested paths, and pass/fail for map items, chat, files, and reconnect.

:::

:::panel 268

### Resolve before publication

Confirm the release format, download location, version matrix, runtime architecture, and installation permissions.

Test upgrade preservation, EXE and WPK removal separately, identity sign-in and renewal, mesh-derived ports, and supported transports. Validate managed PDL provisioning before documenting a fleet workflow.

Verify settings application, retention, content behavior, log collection, and support details. Reconcile displayed versions with the package. Capture the standalone .NET runtime installer; supplied SDK screens do not document that workflow.

Have a second operator complete the full procedure; record corrections and the final result.

:::

Basis: FDE-420; ATAK guide draft 18 pages 3–33; plugin repository 5062a6d; supplied WinTAK manual dated 16 Nov 2026. Comparison and screenshot decisions are recorded in the accompanying manual-review.md and screenshot-review.md. Windows/ATAK walkthroughs remain pending.

## Current capture priorities

- WPK drop onto the map, trust/installation prompts and EULA (IC02 supplemental).
- PDL file selection (IC04 supplemental), PDL upload success/restart (IC05), and Shared Key activation with no peers (IC07).
- Tested LAN/discovery settings (IC08), optional WinTAK client for server listener (IC09), optional ATAK diagnostic settings (IC10).
- Two-way markers/updates (IC11), chat and complete file receipt (IC12).
- Standalone .NET Runtime x64 installer and completion; the existing SDK sequence remains excluded.

Confirm supported OS/WinTAK/plugin versions, runtime support and permissions, settings behavior, log collection and support details. Rehearse the Shared Key procedure with a second operator. OIDC, mesh-derived ports, update/removal and managed provisioning remain outside this edition, with their unresolved evidence retained in earlier review records. No release approval is recorded.

## Verification

Draft 05 builds at ten pages with five screenshot crops. All ten rendered pages were visually inspected. Internal references, assets, page count and overflow checks pass. `npm run check` passes for all eight publications and the paired training actions; `git diff --check` passes. A source scan confirms that legacy EXE, repository commentary, OIDC, browser sign-in, mesh selection and generic update instructions are absent from the operator guide. No Windows walkthrough or release approval was performed in this edit.
