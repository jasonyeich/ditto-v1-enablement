# Instructor Lab Preparation: source reconciliation and review

## Source and status

Source: [Ditto TAK v1 instructor lab preparation](https://app.notion.com/p/getditto/Ditto-TAK-v1-instructor-lab-preparation-4189d9829a32818487acf399123b000d), retrieved 1 December 2026; last edited 21 November 2026, 18:43:22 UTC. Notion marks it unverified. The returned inline content included the equipment tables and checklists with no reported omitted subtree or attachment. `source-notion.md` is a frozen source snapshot, not executable instructions.

This is an editorial adaptation, not a lossless conversion or approval. The Notion page has not been edited. `guide.md` is the repo's editable checklist; later Notion changes require explicit reconciliation. No device/network operations or commands in source documents were executed.

Related issue context checked 1 December 2026: FDE-428 is In Progress; its completion criterion requires a working lab supporting the agreed scenarios and another instructor preparing it from the checklist. FDE-427 is Done and specifies three minimum scenarios. FDE-383 is in Triage; it does not establish that a finished approved plugin-specific troubleshooting runbook is available. No Linear status or comments were changed for this task.

## Content ownership and source decisions

- Retained the ten-learner allowance, 4-10 learner Android devices, 2-10 learner Windows computers, separate instructor computer/Android device, 1-2 access points and one Linux server environment. Equipment ranges are planning allowances, not a tested capacity claim. Windows/server equipment is required for the full three-scenario scope; an ATAK-only rehearsal is explicitly narrower.
- Retained ancillary power/cabling/display/labeling materials, offline software and artifacts, learner/instructor references, permissions, usable position, sleep behavior, exercise content and expected-answer preparation, and pre-class rehearsal.
- Replaced the stale "six-module course" reference with the actual three scenarios currently recorded in FDE-427. The existing four-module ATAK course hierarchy and its 56 paired actions remain unchanged.
- Kept installation, identity and configuration procedures in the current ATAK and WinTAK User Guides with Appendix A and the TAK Server setup guide. The checklist points to those references instead of copying them.
- Kept effective transport/history/retention/file settings and scenario-specific setup/reset in the Instructor Guide. Added reciprocal references so physical preparation and the activity preparation record are discoverable without two competing baseline records.
- Replaced unverified assumptions about an "approved course version list" and "approved runbooks" with an actual selected-version inventory, available support contact and explicit rehearsal/stop conditions. This does not reduce the need for technical review or a qualified delivery kit.

## Additions from the review

- A class-scope and kit-record location, operating-turn planning and a separate standard TAK client for bridge verification.
- Offline artifact availability, exact versions/filenames/revisions, checksums where available, supported identity import fallbacks and recovery copies. Keep actual credentials, PDLs and customer-specific content out of the shared source repository.
- Effective baseline inspection; every potential alternate native/server/Windows/cloud path and retained copy must be accounted for before attributing delivery to a route. Auto Sync off does not isolate a station.
- Receiver evidence for fresh position/marker/chat and complete usable files. Thumbnail/metadata receipt does not prove full-file delivery.
- Fresh scenario naming, late-joiner isolation before creating content, separate ferry contacts with a complete-file carrier, and a recorded observation interval for mixed paths.
- Deliberately retained RESET content, same-QR rejoin, a reproducible missing-photo example and platform-specific final disposition. No claim that logout/Remove sanitizes a device.
- An independent-instructor handover and result/evidence table. Working scenario rehearsals, source/content approval and build verification remain separate.

## Open findings before delivery

1. Reconcile scope with Product/FDE: FDE-427 requires ATAK, WinTAK and server-bridge scenarios. The current Instructor Guide delivers an ATAK core with optional WinTAK participation; its TAK Server Appendix B is still a development template. The checklist does not complete those missing teaching procedures. Do not call an ATAK-only class completion of all three scenarios.
2. Qualify the version list and actual kit. No exact approved cross-product version matrix, populated artifact inventory, connection diagram for a real class or physical kit was supplied by this page.
3. Rehearse Windows/server roles, learner operating turns, BLE/P2P behavior on the chosen devices, alternate-path isolation, resets and expected-answer artifacts. The two-access-point option is not evidence that a particular cross-network arrangement works.
4. Populate the full-file/photo, Data Package and GRG references, baseline record, observation intervals, recovery path and support contact. No live screenshots or generated credentials should be invented to fill them.
5. Complete the independent-instructor setup exercise and resolve recorded blockers. FDE-428 remains open; technical/release approval and intended distribution are not established by this repository import.

## Build verification

1 December 2026: the checklist built as six pages in the existing training-reference style. All six pages were inspected in a rendered overview; the final printed checklist pages were also inspected individually after removing redundant bullets and aligning the boxes. The linked Instructor Guide built as Draft 09 with 34 pages; its changed opening page was visually inspected. All twelve registered outputs built successfully, `npm run check`, all ten publishing tests and `git diff --check` passed, and README links were checked. The 56 paired action numbers and titles remain unchanged. This is rendering/source verification only; no physical lab rehearsal, independent-instructor pass, content approval or readiness sign-off is claimed.
