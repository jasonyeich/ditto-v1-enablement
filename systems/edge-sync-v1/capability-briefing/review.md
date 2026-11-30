# Capability briefing review record

## Edition and editorial direction

Draft 03, 30 November 2026. Jason requested repository/build integration after reviewing the standalone Draft 02. This edition removes Deployment context and Operating boundaries, places configured bridge behavior before the persistent-peer example, and ends on the persistent peer. The resulting deck has 11 slides. Required limitations remain beside relevant content or in presenter notes.

The cover retains the shorter product title and Ditto peer-network illustration from the second pass. ATAK remains the primary operator context. The server plugin provides interoperability with traditional TAK Server clients and a persistent Ditto peer. This deck remains separate from the leadership briefing, concepts publications and operating course.

## Editable source and outputs

`guide.md` is canonical for slide text, order, presenter notes and source references. `document.json` defines the edition, PDF name, widescreen dimensions and deliberate 11-page guard. `layout.css` preserves the reviewed compositions; assets live in this publication. The build produces an 11-page landscape PDF, a browser slide preview and separate presenter notes under ignored `dist/03-overviews-and-briefings/02-edge-sync-v1-capability-briefing/`.

The standalone PowerPoint drafts remain historical prototypes outside the repository. This publication follows the repository's Markdown-to-HTML/PDF build rather than maintaining a second, drifting PowerPoint source. Repository build integration does not require the Codex-only presentation runtime. No PowerPoint export is claimed by this build.

## Source provenance

- The ATAK v1 User Guide provides the main capability and employment narrative. Its source screenshots and diagrams were copied with descriptive filenames into this publication. They illustrate behavior and do not establish a tested device count, range or throughput.
- `assets/files.svg` comes from the Concepts and Architecture student briefing. `assets/persistent-peer.svg` adapts that briefing's `later-contact.svg` by relabeling the middle participant as the TAK Server plugin and the outside participants as ATAK peers.
- `assets/ditto-peer-network.png` is a proportional crop of slide 13 from [DITTO - FULL PLATFORM DECK](https://docs.google.com/presentation/d/1smmzpApcebexk8C4eAIWMIkgK-_tWOn_RrNXJyJ22VQ/edit). It depicts generic peer synchronization. The broader deck's product promises and transport parity are not imported into TAK v1 claims.
- The [Ditto Overview Slides 20260825 v3](https://docs.google.com/presentation/d/1JkjmwhYb6Y3KE0Nj0Ks9CU2rMB-BMtDppZNP171pnYk/edit) and [Ditto 2025 Blank Template](https://docs.google.com/presentation/d/1YRs0EybMwHOyO1XbBzISXza-0XQvMuin7fD5Npp-HVw/edit) were inspected for narrative and layout ideas. Neither is a required matching template. Their UTDF/program scope and broader platform claims remain outside this briefing.
- The TAK Server guide and source at `31358ac15fd1fbf1396d8aa1266e774b27e90d48` support the server peer, bridge and file-handling explanations. The guide's pending release checks remain unresolved.

## Review still required

Jason's editorial direction and permission to integrate the deck are not technical release approval. Confirm the qualified ATAK/TAK Server/plugin profile, live interoperability, persistent storage and attachment relay. Preserve and recheck the significant file limitations: standard clients manually download files bridged from Ditto, and Ditto-to-server uploads receive all-groups access in the reviewed source. Group mappings must not be described as isolation for those uploads.

No device walkthrough, security approval, public/government-channel release approval or named final content acceptance is recorded. Agree the intended distribution and owner with Product/FDE and the PRD-181 content matrix before release. Do not infer encryption-at-rest, accreditation, range, throughput or scale guarantees from generic Ditto material. See slide notes and the existing product review records for the detailed source boundaries.

## Build verification

Build, PDF inspection and repository checks are recorded separately from acceptance. They verify generated output and source integrity, not live product behavior or permission to distribute.

30 November 2026: the capability deck built as 11 widescreen pages, and every rendered slide was visually inspected. The final sequence places configured bridge behavior on slide 10 and the persistent-peer example on slide 11. The PDF excludes presenter notes and the removed deployment/boundary slides. Notes and source references remain in the separate notes outputs. All eleven registered publications built successfully. `npm run check`, all seven `npm test` cases and `git diff --check` passed. These checks do not change the pending acceptance and release status above.
