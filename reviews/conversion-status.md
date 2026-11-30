# Conversion status

| Publication | Source | Conversion | Build | User approval |
| --- | --- | --- | --- | --- |
| ATAK User Guide | Review Draft 18 | Editable body and appendix; original two opening PDF pages retained | 33 pages | Pending |
| ATAK Quick Reference | Review Draft 18 | Editable Markdown with source screenshots and SVG callouts | 2 pages | Pending |
| ATAK Installation and Configuration Guide | Review Draft 18 appendix, standalone edition | Reuses canonical User Guide appendix; independent page numbering and header | 14 pages | Pending |
| ATAK Instructor Guide | Draft 05 conversion; Draft 08 editorial revision | 56 paired actions retained; core transport exploration, workstation appendix and server template | 34 pages | Pending |
| ATAK Learner Workbook | Draft 05 conversion; Draft 08 editorial revision | 56 paired actions retained; core transport exploration, workstation appendix and server template | 26 pages | Pending |
| WinTAK User Guide | Editorial adaptation of Word Draft 02; Review Draft 04 | Everyday operation, selected screenshots and logs; setup kept in companion source | 9 pages | Pending |
| WinTAK Installation and Configuration | Draft 02 conversion; Draft 08 editorial revision | WPK/Shared Key setup, settings reference and concise exchange check | 11 pages | Pending |
| WinTAK User Guide with Appendix A | User Draft 04 / Setup Draft 08 | Assembled from both canonical publications, with continuous page references | 20 pages | Pending |
| TAK Server Installation and Configuration | Review Draft 03 editorial revision | Editable Markdown, connection diagram and YAML example; internal release checks kept separately | 13 pages | Pending |
| Concepts and Architecture: Instructor Reference | Newly authored Draft 04 | Standalone instructor background, quick answers, architecture diagrams and source register | 14 pages | Pending |
| Concepts and Architecture: Student Briefing | Newly authored Draft 03 | Standalone visual narrative with concrete data/file/connection explanations | 11 pages | Pending |
| Ditto Edge Sync for TAK: v1 Capability Briefing | Authored Draft 03, adapted from standalone Draft 02 | Widescreen Markdown deck; presenter notes; persistent-peer example closes | 11 slides | Pending |

## Open review items

- Quick Reference retains the original highlighted first-line support placeholder: CONTACT DETAILS TO BE CONFIRMED.
- User Guide opening pages remain a retained PDF asset. Decide whether to rebuild these as editable cover templates before the next edition.
- Converted product guides retain original technical content and review notes. Conversion checks do not confirm that instructions match a live plugin build.
- Confirm final fonts, screenshot readability, callout placement, page flow, contents links, examples, and print usability before accepting the pilots.
- Original diagrams contain embedded text. Markdown prose is editable; text inside those diagrams requires image edits.

- Draft 08 training points to ATAK User Guide Review Draft 18 by section; the inherited dashboard image remains labeled as a Draft 14 locator and needs comparison with the delivery build.
- Training exercises still require rehearsal on the intended ATAK/plugin build. Core ATAK topology variations need equipment rehearsal, including BLE/P2P concurrency with LAN. Windows/ATAK release testing remains pending. The current WinTAK training uses LAN plus phone-side transports; local-LAN and remote-VPN server variants are deferred to focused TAK Server training work. TAK Server Appendix B is a template pending focused expansion and is not delivery-ready.

- WinTAK Draft 06 covers WPK installation and Shared Key PDL activation. Legacy EXE, generic updates and OIDC workflows are outside this edition. The [usability review](../products/wintak-edge-sync-v1/installation-configuration/usability-review.md) supersedes the earlier capture checklist: illustrations are selected for instructional value, and blank Peer Details is not a required connection check. Earlier comparisons remain historical. Complete the Windows/ATAK and optional server walkthroughs, resolve runtime support and obtain release approval before publication.

- The WinTAK [User Guide editorial review](../products/wintak-edge-sync-v1/user-guide/editorial-review.md) records the adaptation, screenshot provenance, content ownership and combined-edition verification. Setup Draft 07 adds sync/preferences guidance; shared references avoid copying routine task instructions into setup. No frozen Word-import audit or user acceptance is claimed for the new editorial adaptation.

- TAK Server Review Draft 03 resolves the stale footer and duplicate section numbering. Live acceptance and the deferred findings remain pending in the [release review](../products/tak-server-edge-sync-v1/installation-configuration/release-review.md); the [manual review](../products/tak-server-edge-sync-v1/installation-configuration/manual-review.md) records the editorial decisions and verification.

## Acceptance record

For each publication, record reviewer, date, exact commit, visual/content findings, and approval. Keep build verification separate from human approval. No user acceptance is recorded yet.

Training migration verification is recorded in [training-conversion.md](training-conversion.md). That frozen Draft 05 conversion record is historical; the intentional Draft 06/07/08 training revisions are recorded in [training-optional-appendices.md](training-optional-appendices.md).

WinTAK migration verification is recorded in [wintak-conversion.md](wintak-conversion.md).

The 30 November WinTAK manual comparison and Draft 03 content decisions are recorded in [manual-review.md](../products/wintak-edge-sync-v1/installation-configuration/manual-review.md). Release testing and human acceptance remain pending.

TAK Server migration verification is recorded in [tak-server-conversion.md](tak-server-conversion.md).

Concept-document source assessment and editorial history are recorded in [edge-sync-v1-concepts.md](edge-sync-v1-concepts.md). Buildable drafts are not recorded as content/release approvals.

Capability briefing provenance, editorial direction and unresolved release checks are recorded in its [review file](../systems/edge-sync-v1/capability-briefing/review.md). Repository integration is authorized; final technical and distribution approval remain pending.
