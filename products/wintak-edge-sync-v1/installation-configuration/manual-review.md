# WinTAK manual comparison and Draft 03 decisions

Subsequent Draft 04 connection-workflow changes and supplied screenshot decisions are recorded in [screenshot-review.md](screenshot-review.md). The Draft 03 record below describes the earlier comparison.

Reviewed 30 November 2026. Content/release approval and a Windows/ATAK walkthrough remain pending. This is an editorial comparison, not evidence that a released Windows package was tested.

## Sources and scope

- Enablement `guide.md`, originally converted from Installation and Configuration Draft 02, with twelve screenshot slots IC01–IC12.
- Supplied `Ditto-WinTAK-User-Manual.pdf`, 15 pages, cover dated 16 November 2026. Reviewed from `/Users/jason/Downloads/Ditto-WinTAK-User-Manual.pdf`; SHA-256 `175b47eec9af1d09d7bf52c4ea9a483b80ce215f6fa014f3f42692d334e58dc2`. The supplied copy is unchanged. Page references below are PDF page numbers.
- Local plugin repository `/Users/jason/code/apps/ditto-wintak-plugin`, commit `5062a6d`. This is implementation evidence, not a claim about the installed or next released package. No fetch, Windows installation, network exercise, or destructive operation was performed for this review.

The supplied manual is useful chiefly as a companion User Guide outline. Its installation and identity appendices largely overlap our setup draft. Our guide already adds the mandatory post-import restart, mesh selection, separate activation/connection/content checks, both TCP directions, a two-operator exchange test, and a capture/validation record. Keep these stronger procedural checks and the existing ATAK-derived appearance.

## Incorporated into Installation and Configuration Draft 03

| Source material | Change and evidence |
| --- | --- |
| Runtime requirements, pp. 2, 12 | Clarified that both .NET Framework 4.8.1 and .NET 8 x64 runtime are required. `src/plugin/DittoWinTakPlugin.csproj` targets `net481`; `src/dittoservice/DittoService.csproj` targets `net8.0`. Retained the runtime-dialog architecture discrepancy for release validation. |
| Uninstall, pp. 10–11 | Added Windows Installed Apps removal specifically for the setup EXE. `installer/DittoWinTakInstaller.iss` defines the display name and deliberately preserves `wintak/ditto`. Do not apply this workflow to WPK installations without testing. Upgrade/removal verification remains open. |
| PDL storage, p. 11 | Added the current-user `%APPDATA%\wintak\ditto\identity.pdl` path, confirmed in `src/plugin/license/LicenseManager.cs`, and protection/exclusion from diagnostic bundles. This is not a managed-provisioning procedure. |
| Existing map items, pp. 5, 12 | Added **Find Unsynced Items… → Select None → choose items → Sync Selected**, followed by ATAK confirmation. `src/plugin/ui/SyncExistingMapItemsWindow.xaml.cs` starts candidates selected; `DittoPluginModule.cs` sends `FORCE_PUBLISH`, bypassing Auto Sync. A local success message does not establish remote receipt or exhaustive detection of every map object. |
| Diagnostics, pp. 12–13 | Made Export Logs behavior and collection explicit. `src/plugin/ui/SupportPage.xaml.cs` opens `%APPDATA%\wintak`; it does not assemble/export a bundle. `DittoPluginModule.cs` writes `ditto-plugin.log`; `docs/DEV_SETUP.md` identifies session/error logs under `Logs`. Added review for sensitive information and an approved support channel rather than unconfirmed addresses. |

## Claims to reconcile before adopting

| Supplied manual | Assessment and disposition |
| --- | --- |
| Plugin version 0.1.0 on p. 1; 1.0 on p. 2; WinTAK 5.6+ and Windows 10+ | Internally inconsistent plugin versions. Establish the supported OS/WinTAK/plugin matrix from the issued package and its release owner; do not convert these into approved prerequisites. Runtime availability also depends on the actual Windows release. |
| BLE, P2P WiFi/WiFi Direct, automatic transport choice, and all-transports-enabled defaults, pp. 3, 7 | UI controls do not prove Windows transport support or defaults. `src/dittoservice/DittoManager.cs` maps P2P WiFi to `PeerToPeer.Awdl`, not evidence of WiFi Direct. Independently test LAN/discovery and each advertised Windows transport; record retained settings and alternate paths. |
| Candidate connects to all peers; Star connects only to configured peer, p. 8 | Verify actual topology and other enabled transports. Avoid exclusivity promises from the mode label alone. Retain the known-peer TCP procedure and mesh-derived SO port qualification. |
| Two authentication modes and restart “if prompted,” pp. 4, 11 | Match the issued identity and current parser/UI, rather than reducing the release to two modes. `DittoView.xaml.cs` explicitly requests restart after upload, including authenticated identities. Keep our required restart and **Choose a Mesh** step. Sign-in success does not prove peer connection or content exchange. |
| “No administrator rights required,” plugin path, and common uninstall, p. 10 | The Inno setup script uses `PrivilegesRequired=lowest`, but runtime installation and local policy need separate validation. Package layouts differ; the EXE path is not a universal WPK path. Confirm removal and preservation on each issued package. Do not add a blanket no-admin promise or data-folder deletion instruction. |
| All overlays, automatic file import, arbitrary files, multi-hop delivery and last-write-wins conflict resolution, pp. 3, 5–6 | Treat as candidate capabilities, not acceptance evidence. Test representative routes/shapes/overlays, attachment handling, file limits, receiver import, disconnected recovery and concurrent edits on the intended versions. Avoid a blanket conflict-resolution rule or guaranteed delivery to every peer. |
| Auto Sync and Find Unsynced Items, pp. 5–8, 12 | Keep recovery restricted to selected eligible map candidates. `src/dittoservice/Program.cs` gates normal outgoing CoT and incoming map/track dispatch with Auto Sync; manual `FORCE_PUBLISH` bypasses that gate. Do not borrow ATAK's Auto Sync semantics or promise automatic historical backfill. |
| Logout / Clear Ditto Content, p. 9; deletion glossary, p. 15 | The current Support UI labels Data Management **Not Implemented**, although handlers exist. Keep these out of operator procedures until behavior is validated. Do not infer local/global deletion, restoration or retention semantics from the glossary. |
| MDM/file placement and TAK Server/data-package distribution, pp. 11–12 | Useful deployment topics, but not a tested provisioning workflow. Validate target Windows user, permissions, PDL assignment, restart, authentication, update and recovery before adding a managed-deployment appendix. |
| Support links and addresses, p. 2 | Confirm ownership and current WinTAK destination before publication. The supplied plugin documentation link names ATAK. Retain the open support-details item. |
| PDL expanded as “Portable Ditto License,” p. 3, and “Peer Ditto License,” p. 14 | Inconsistent terminology. Keep the operator-facing term PDL pending an authoritative product naming decision. |

## Companion User Guide content to carry forward

These are proposed sections for the separate User Guide, not additional installation steps or a newly approved publication.

| Proposed section | Useful supplied material | Required treatment |
| --- | --- | --- |
| Start Ditto | Tools ribbon, EULA, first launch, p. 4 | Show first-use and returning-user states; link to setup for PDL/sign-in. Capture the agreed release. |
| Read the dashboard | Banner, peers, document counts, mesh and peer details, p. 5 | Explain local store counts versus remote receipt. Capture activated/no-peers, connected and service-offline states. |
| Share map content | Normal WinTAK authoring and Find Unsynced Items, pp. 5–6 | Separate new content from selected existing items. Test filters, time range, updates, incoming behavior and Auto Sync off/on. |
| Share files and attachments | Browse/Publish File, Select Map Item, confirmation, pp. 5–6 | Verify eligible types, limits and map-item association. Local publish completion is not a delivery acknowledgment. |
| Receive and open files | Ditto Files, Download, Refresh, pp. 6–7 | Distinguish thumbnail from complete file, pending/retry states, and opening versus automatic platform import. |
| Chat | Native Ditto room, p. 7 | Show a two-way exchange and actual Sync All Chat behavior. |
| Configure preferences | Transports, Sync, Advanced, Support and License Information, pp. 7–10 | Use task-based settings guidance and tested profiles. Label unverified controls; exclude unvalidated data-management actions. Hide tokens in screenshots. |
| Troubleshoot and explain terms | Diagnostics and glossary, pp. 12–15 | Include concrete status/action pairs. Reconcile PDL naming and deletion/conflict claims before reusing definitions. |

Keep the User Guide focused on routine operation, with setup in this publication. Retain all twelve installation capture slots. Add separate User Guide captures when that publication is authored; the supplied PDF contains no workflow screenshots to substitute for them.

## Verification record

Draft 03 intentionally changes the converted text; the frozen Draft 02 import baseline is unchanged. The affected publication built successfully at ten pages with no horizontal overflow; all ten rendered pages were inspected, including the revised prerequisite, installation, PDL, troubleshooting and validation pages. The established appearance and all twelve screenshot slots are retained. `npm run check` passed for all eight publications, including the paired training-action checks; `git diff --check` passed. No reviewer approval is inferred from this comparison or a successful build.
