# WinTAK User Guide editorial adaptation

30 November 2026. Current editions: User Guide Review Draft 04 and Installation and Configuration Review Draft 08. The original adaptation record below describes Draft 03 / Setup Draft 07; this update supersedes its chat scope, screenshot counts and development-caveat wording. No release approval is inferred.

## Draft 04 delivery update

The user directed us to keep enablement delivery moving despite the plugin needing substantial rework. Favor simple, light operator instructions for observable workflows, and revise them with the software. Broad implementation validation and rework remain in these authoring records rather than becoming repeated warnings in the operator guide or automatic blockers to the basic enablement material.

Page 2 now describes each visible dashboard control separately. File and attachment actions are referenced on their illustrated task page, not run together beside a screenshot that omits them. Page 3 replaces the individual-chat validation caveat and “for this WinTAK chat procedure” wording with short native team/direct-chat steps, retaining Auto Sync and Sync All Chat guidance. Page 4 uses the supplied item-selection dialog and simpler Auto Sync wording. The presence-viewer caption and setup's Big Peer note were also simplified; prior implementation findings remain in the historical records.

The user reports an initial successful P2P-chat test involving a BLE-only ATAK device, another ATAK on WinTAK's LAN, and WinTAK. This supports a simple direct-chat workflow and a reminder to leave Sync All Chat enabled. Exact software versions and a full conversation/transport matrix were not supplied; the observation is not recorded as exhaustive verification or a privacy guarantee. It supersedes the earlier blanket operator-facing caveat about individual conversations.

New screenshots are unchanged originals in `/Users/jason/Downloads/WinTAKScreens/NewNewScreens/`:

| Source | Asset and treatment | SHA-256 of original |
| --- | --- | --- |
| Screenshot 2026-11-30 161504.png | `assets/chat-contacts.png`, crop `(0,0,352,279)` to retain Ditto and individual chat buttons without the empty pane below. Replaces the PLI/settings illustration on the chat/location page. | `c5b0a2861614263f58701b1bd14c83f4d551a349bb5b2a390c948043ed9c7d47` |
| Screenshot 2026-11-30 162547.png | `assets/unsynced-items.png`, unchanged copy; shows candidate selection, Select None and Sync Selected. | `b9c33db76fb371f1fd853311e07509350b68d56b11cc6885585a088991d40aeb` |
| Screenshot 2026-11-30 161532.png | Omitted: the long group-chat view has substantial empty space; Contacts already locates the relevant entry points. | `01170082ffb2ad1797e9df309c71c941855b332d23152a29727ca19d450877bb` |

No UI text/state was synthesized or rearranged. The old sync-control crop remains available as an unused asset. The User Guide has six placed screenshots, setup seven and the combined edition thirteen. Pagination remains 9 / 11 / 20. All three outputs built; changed pages were rendered and visually inspected in standalone/combined form. `npm run check` passes all ten outputs and the paired training checks; `git diff --check` passes. No plugin code or shared publishing tooling changed in this revision.

## Basis and editorial approach

The older Word User Guide Draft 02 contains useful task descriptions but also stale assumptions, extensive screenshot placeholders, OIDC scope and reliance on Peer Details. Starting with a clean Markdown structure and selectively adapting those descriptions was simpler than preserving its page structure. This is an editorial adaptation, registered as `origin: authored`, not a lossless Word conversion. The source document is unchanged:

`/Users/jason/code/apps/ditto-wintak-plugin/docs/user-guides/Ditto_WinTAK_User_Guide_Draft_02.docx`

SHA-256: `9d010b3a228fec296adfe4ddfc7dab09c4b8c56c009717c41ac7519546fa6469`.

The ATAK User Guide supplies the organizational and visual model: overview/contents, dashboard and task-oriented operation, concepts of employment, logs, and installation/configuration as an appendix. WinTAK retains native controls and behavior; ATAK-specific chat, deletion, preference import, QR and recovery workflows were not copied across.

The supplied WinTAK manual and all prior setup review records remain supporting context, with their contradictions and unresolved claims preserved. Local plugin implementation at `5062a6d` was consulted for status, Auto Sync, chat, files, settings and logs. No newly documented capability was inferred from a checkbox alone.

## Content ownership and overlap

| Canonical source | Owns |
| --- | --- |
| User Guide `guide.md` | Opening/reading the dashboard, Ditto chat and location, sharing new/existing map items, data browser, publishing/downloading files and attachments, employment examples, collecting logs. |
| Installation and Configuration `guide.md` | WPK prerequisites/install, Shared Key PDL activation, LAN and optional server TCP setup, sync settings reference, initial acceptance checks, startup/runtime/network troubleshooting. |
| Combined-edition `document.json` | Assembly metadata, output title and expected pagination; no duplicate prose or assets. |

Setup's previous full map/chat/file procedures became a concise initial-check table with references to the everyday tasks. Existing-item publishing and full log collection live in the User Guide; setup keeps symptom guidance and references. The settings reference describes implications, while task pages explain the controls needed for that action. This is deliberate task/reference overlap rather than two independently maintained procedures.

Standalone cross-publication references retain readable titles/sections. When both sources are assembled, the same references become internal links with the actual final page number. The combined edition uses continuous numbering and an Appendix A running header; appendix section numbering stays local, following the ATAK example.

## Latest context incorporated

- WPK only; Shared Key PDL activation. Legacy EXE, generic updates, OIDC and mesh selection remain outside scope.
- Peer Details is not an operator prerequisite. Presence and count are connection indicators; remote content confirms the result. See the implementation finding in `../installation-configuration/usability-review.md`.
- Big Peer is not conflated with Shared Key + OIDC. Setup explains that the checkbox does not grant cloud access and is not verified as a connection-control mechanism. Local source saves/logs the flag without applying it to the configured WebSocket endpoints.
- WinTAK Auto Sync gates normal outbound CoT and incoming map/track dispatch; Find Unsynced Items uses manual FORCE_PUBLISH. Turning Auto Sync off is not described as disconnecting Ditto or as the ATAK behavior.
- `src/dittoservice/Program.cs` gates outgoing chat writes with `AllChat`. The WinTAK Ditto conversation procedure explicitly enables Auto Sync and Sync All Chat, avoiding an unverified assumption about ATAK's narrower toggle semantics. Incoming individual/private conversation behavior remains unvalidated.
- File entries/previews and full bytes are distinct; Download/Retry and opening a complete file are covered without invented receiver screenshots or guaranteed automatic import.
- WinTAK PREF import is separate from the plugin's JSON settings. The [WinTAK 5.2 Software User Manual, page 62](https://static1.squarespace.com/static/5404b7d2e4b0feb6e5d9636b/t/6756e114612dee018d9a5981/1733746981789/WinTAK%2BSUM%2B5.2.pdf#page=62) lists PREF as importable. No Ditto PREF importer/exporter was found in local plugin source; no unsupported file-copy provisioning procedure was added.

## Screenshot provenance

Originals remain unchanged under `/Users/jason/Downloads/WinTAKScreens/`. Crops preserve the original UI; no text or controls were synthesized, rearranged or retouched. Coordinates are source pixels `(left, top, right, bottom)`.

| Asset | Original and crop | Purpose |
| --- | --- | --- |
| assets/dashboard.png | Connected.png · `(1574,171,1898,638)` | Status, counts and existing-item tool; shows the actual controls rather than a placeholder. |
| assets/share-controls.png | Connected.png · `(1578,522,1895,903)` | Locate file/attachment controls below the counts. |
| assets/presence-viewer.png | Screenshot 2026-11-30 131522.png · `(1580,428,1896,892)` | Device names and presence relationships; its legend is not evidence of Windows transport support. |
| assets/sync-controls.png | NewScreens/Screenshot 2026-11-30 145523.png · `(0,0,354,426)` | Locate Auto Sync and PLI controls. Shown values are examples, not release defaults. |
| assets/support-controls.png | NewScreens/Screenshot 2026-11-30 145705.png · `(0,0,339,293)` | Locate Debug Logging, Save and Export Logs. Unvalidated data-management actions are outside the crop. |
| assets/ditto-mark.png | Copy of the existing setup brand asset | Established running-header appearance. |

Source hashes are retained in setup's `screenshot-review.md` and `usability-review.md`. No map/marker comparison screenshots or empty capture slots were added. Chat, data browser and file-receive instructions use concise prose where no valuable screenshot is available.

## Scope limits and release review

Retain validation of the runtime support/upgrade plan, supported versions, actual Windows transports, settings effects/retention, individual chat, file types/import, Quick Pic automation, map shapes/routes, visibility/deletion/recovery and support details. None is silently approved by these drafts. The guide does not promise universal delivery, cloud availability, pure topology isolation, global last-write-wins behavior or an untested cleanup/restore procedure.

The build supports the requested three WinTAK distribution options now. It is limited to one editable base and one editable appendix without retained front matter; migrating ATAK's retained opening pages and its embedded appendix into the same composition scheme is separate work. Existing ATAK publications retain their source structure and appearance.

## Verification

All ten registered outputs built after the shared-tooling changes. Final WinTAK outputs are User Guide 9 pages / 5 screenshots, Installation and Configuration 11 pages / 7 screenshots, and combined edition 20 pages / 12 screenshot placements. Every WinTAK PDF page was rendered and visually inspected; the revised PLI crop and final acceptance table were re-rendered after their last edits. The combined appendix starts on page 10 with its own running label; PDF destinations were checked against the actual pages for PDL import (13), settings (16), acceptance checks (17), troubleshooting (18) and the final diagnostic (20). No unresolved authoring tokens remain in the three PDFs.

`npm test` passes five assembly/freshness/regression tests. `npm run check` passes all ten outputs and the 56 paired training-action checks. `git diff --check` passes. The frozen migration baselines were not changed or audited as editorial acceptance. No human acceptance or live release walkthrough is inferred from successful tooling.


## Combined-only edition and TAK cover — 30 November 2026

Jason chose a single User Guide with installation/configuration in Appendix A for both ATAK and WinTAK. This supersedes earlier notes describing three published WinTAK editions. `wintak-user-guide` now assembles this body and the setup source (still Draft 08) into Review Draft 05. Setup remains a source component, with no independent output. The former alternate combined manifest and standalone ATAK setup manifest are removed; Git retains their history. All prior unresolved technical findings and acceptance requirements remain open.

The supplied `Ditto-WinTAK-User-Manual.pdf` (first page; SHA-256 `175b47eec9af1d09d7bf52c4ea9a483b80ce215f6fa014f3f42692d334e58dc2`) contains the same TAK cover artwork family as ATAK. Its embedded background image was extracted unchanged to `assets/tak-cover.png` (SHA-256 `a39cfcc7968908c111dbb0eaa9929044f630559f230f73ae713702f95a4844d4`). The normal build places editable title and edition text over that artwork. The reference cover’s plugin version 0.1.0 and WinTAK requirement are not copied into the current cover; this packaging revision does not establish a newly qualified software release. No instructions from that reference document were executed.

The User Guide is 21 pages: one landscape TAK cover, nine operating pages and eleven appendix pages. The appendix begins on page 11, with continuous page numbering and internal links between body and appendix. Technical procedure content is retained; companion references now identify Appendix A. This is a review draft, not recorded human release approval.

Verification: all eleven published outputs built, `npm run check` passed, all ten publishing tests passed, and README links were checked. PDF destinations match the final page map: Appendix A starts at 11, PDL import at 14 and runtime recovery at 20. The complete 21-page PDF was inspected in a rendered overview; the cover, opening overview and appendix overview were also inspected individually. Retired output folders were moved out of the local `dist/` tree. No human acceptance or release approval is implied.
