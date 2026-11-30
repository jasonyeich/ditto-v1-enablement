# Edge Sync v1 concepts and architecture - research and review

Prepared 21 November 2026. Newly authored Draft 01, separate from the existing instructor guide/workbook. No user acceptance, release approval or live device testing is implied. Research was targeted, not an exhaustive audit of Notion.

## Deliverable and boundaries

The standalone publication is `systems/edge-sync-v1/concepts-architecture/`, registered as `edge-sync-v1-concepts-architecture`. It uses the existing training typography and its own source, metadata, four editable SVGs and independent PDF build. It does not add an activity or change the 56-action paired course, its timing, or any product manual. Local working changes must be preserved.

The main explanation precedes configuration: what Ditto is; how it fits TAK; a recurring report/photograph passing through changed contacts; CRDTs and convergence; a mixed ATAK/WinTAK LAN/phone topology; local-LAN and remote-VPN TAK Server variants; identity/access; encryption and stored-data boundaries; realistic expectations. The learner-facing explanation is followed by clearly marked instructor notes, technical review and linked source registers. No screenshots or slide deck are necessary to explain these concepts in this first pass.

## Notion source assessment

### Useful with explicit scope

- **TAK Edge Sync**, `610165fb-8c38-494c-9da3-287c11bbb8dd`: current catalog explicitly separates fielded v1 ATAK/WinTAK/server integrations from the v2 direction. Useful for product framing and role boundaries. The full page and relationship diagram mix versions, so the generic diagram and future platform list are not copied into the v1 architecture.
- **Ditto TLS & Security Architecture**, `3929d982-9a32-8026-9fe0-dc11845f380d`: detailed peer/cloud transport and trust distinctions, dated August 2026. Notion verification state is unverified; a code-oriented document describing fielded/current SDK behavior is not evidence of the exact SDK/configuration bundled in a v1 package. Used with public SDK v4 TLS documentation and explicit review qualifications. No internal source paths or deployment secrets are required in the learning narrative.
- **Representative TAK Customer Network**, `3f09d982-9a32-8142-9f1c-ca523cf9c431`: supports the VPN lab context. It is a planning document with unresolved setup work, not completed deployment evidence. The two server variants are also explicit user requirements; exact WinTAK-to-plugin interoperability stays unvalidated.
- **TAK v1 Enablement Materials**, `3fb9d982-9a32-8164-a3b4-c0f523d6bd92`: personas and scenario-led instructor needs are relevant. Scope excludes v2/Mission Fabric. Its older document-destination suggestions do not replace the established editable repository workflow in this conversation.
- **TAK Network Topologies**, `1929d982-9a32-8098-b628-f2b110d000cf`: useful separation of standalone TAK, MANET, local server and peer concepts. Contains TODO diagrams, future Fabric/edge components and an edge-only/no-cloud limitation that cannot be generalized against the current v1 manual's Big Peer example. No future architecture or fixed-port assumptions are adopted.

### Background or unsuitable as direct teaching evidence

- **Understanding Ditto (overview)**, `352d2e94-1689-42f7-9aee-fc4e67dbff8b`: an empty section marker, explicitly not started. Its title does not establish useful foundational teaching content.
- **DA1: Ditto Overview**, `1739d982-9a32-80af-b5b2-d473b05e8d96`: a not-started course template with placeholder outcomes and assessment prompts. Not treated as a completed lesson.
- **Ditto 101**, `e24061d5-d1d0-4f53-8a15-747056a8e20a`: a short topic outline/video and unrelated developer follow-up example. Helpful topic reminder, not a ready-made TAK lesson. No claim is based on an unviewed video.
- **CRDT** and **CRDT Document**, `f9683839-b02b-4dfc-99ef-c7df9d67c185` and `772000ea-9bc1-424c-b0f1-eb39618115c7`: glossary definition/link or blank body, not enough to establish merge outcomes. Public document-model and conflict-pattern references supply the needed technical support.
- **Edge Sync - TAK Identity**, `40e9d982-9a32-80d9-a0f0-c4b1f132285b`: mixes future auth, delegated edge administration and v2 requirements. Those roles, APIs and revocation promises are excluded from v1 teaching.
- **Shared Key Authentication: Overview and Risks**, `4079d982-9a32-80af-ae4d-eeee68724ac1`: internal positioning guidance with newer SDK terminology and explicit customer-facing restrictions. Not copied or linked in the learner document. Its references to Ditto Server/cloud must not be confused with a TAK Server running a small-peer plugin. The draft uses mode/permission distinctions supported by public documentation and leaves deployment claims for review.
- **Encryption Footprint - Platform / Big Peer Cloud**, `3b39d982-9a32-812d-9553-f08ebf52777c`: cloud infrastructure-specific and dated. Its infrastructure encryption posture does not establish device/plugin at-rest protection. Account identifiers, infrastructure details and internal commercial gaps are not reproduced in the teaching document.
- **TAK Edge Sync Customer Version Matrix**, `3e19d982-9a32-810f-92a4-dd603c566b35`: adoption/planning inventory, not a tested host/plugin/SDK compatibility matrix. Customer names and statuses are unnecessary for the foundation and are not copied.
- **Data Sync** team page: useful confirmation of conceptual replication/store/network responsibilities, but not an operator course. **System Architecture** search result was an observability-system document; rejected as unrelated rather than treating its title as relevant.

## Public technical evidence

The document source register links What is Ditto, Document Model, Syncing Data, Mesh Networking, Conflict Resolution Patterns, SDK v4 Certificate-Based Security, current Encryption at Rest, Authentication and Authorization, and SDK v4 Large Binary Files. Read the actual pages, not only search snippets. Several `.md` endpoints failed; the corresponding canonical HTML pages were accessible and inspected. A classic CRDT paper endpoint was access-blocked and is not cited as read evidence.

Broad marketing language about always-current data, no lost edits and seamless connectivity is qualified: information needs contact, matching scope and appropriate lifecycle state; merge semantics depend on representation; operational correctness remains with users. No promised radio ranges, transfer rates, per-user v1 access guarantees, automatic individual revocation or opaque non-reader relay are invented.

## Claim-to-evidence and review matrix

| Claim area | Basis | Limit retained |
| --- | --- | --- |
| Ditto/local data | Public introduction; v1 employment manual; product catalog | Local information is not remote information or universal offline functionality. |
| Changing contacts/files | ATAK Draft 18 employment/content procedures; WinTAK setup exchange | Actual payload must be held and reachable; filters/history/removal can matter. |
| CRDTs | Public document model/conflict patterns | Generic field example; exact TAK field mapping not verified. Convergence is not truth or lossless visible history. |
| v1 products | Release-scoped product catalog plus three local manuals | iTAK/TAK-X/v2 thin-client plans are not native v1 commitments. |
| Peer crypto | Public SDK v4 certificate-security page; internal TLS reference | Exact v1 SDK/cipher/terminator configuration not attested. No all-path AES-256 or certification claim. |
| Stored data | Public current at-rest documentation | SDK capability and opt-in do not establish plugin enablement, cross-platform parity or protection of logs/exported files. |
| Server deployments | TAK Server setup; representative VPN planning; user direction | Local vs remote VPN are deployment patterns. Both normal TAK and Ditto-side permissions/paths matter. Validate WinTAK-to-plugin pair. |
| Licensing and group trust | Product setup identity flows; public auth docs | License, callsign, network, trust and authorization are distinct. No per-user guarantees in shared-key mode. |

## Review still required

1. Technical owners should validate the exact v1 host/plugin/SDK baseline and crypto language before customer delivery, especially at-rest protection and peer/cloud/server boundaries.
2. Review the abstract CRDT example against plugin update semantics before using live concurrent marker edits as its demonstration.
3. Rehearse the selected ATAK/WinTAK topology and both server variants independently; establish the Windows-to-server-plugin case before presenting it as tested.
4. Ask a trainer and an operator new to Ditto whether the opening answers their questions before device work; adjust depth based on comprehension, not on adding more terminology.
5. Human content/visual approval and a timing estimate remain pending. This first draft is intended for review, not a merged opening module or a security assurance package.

## Publishing implementation

A `training-reference` layout reuses the training header/footer/appearance without entering the 56-action companion guard. The renderer change is restricted to that additional layout value. The normal check validates the new publication; the migration-only audit skips catalog entries marked `origin: authored` because a newly authored document has no frozen import baseline. Existing migration baselines are untouched. Catalog/rendering changes require a full regression build; compare all six existing previews to confirm their appearance/content remains unchanged. Apply only the new publication, small publishing support changes and research record after PDF review.


## Completed authoring checks

The standalone Draft 01 builds to 14 pages with four editable SVG diagrams. Every page was visually inspected; a crowded server-client diagram label was corrected and rechecked. All 12 external source URLs are present as PDF links, and generated contents destinations/page references pass the builder. Normal checks pass for all seven publications and the original two training companions still match all 56 action IDs/titles.

The full regression build produced byte-identical previews for the six existing publications. Their source Markdown, metadata and assets were not edited. Only their ignored build reports need freshness updates for the additive catalog/rendering changes; their PDFs/previews are preserved. Frozen conversion baselines, prior uncommitted conversions and unrelated shared changes remain intact. No Git staging, commit, push, Notion edit or live-device exercise is performed.


## Draft 02 instructor reference and new student briefing (21 November 2026)

- User clarified that the new narrative covers v1 and explains Ditto concepts/architecture independently of the operating course.
- Reference is now explicitly instructor-only throughout; removed recurring patrol/report story and replaced it with neutral synchronization diagrams and quick-answer sections. Retained detailed CRDT, identity, security and server context for responsive explanations.
- Student briefing is a separate 11-page visual narrative: local data, contact/synchronization, relevant changes/files, merging, connectivity, security, TAK integration and one illustrative architecture. No installation steps, lab sequence, topology menu or prescribed optional-product insertion points.
- Public/internal references reused with their existing evidence limits. No claim that current SDK capabilities prove configuration in issued v1 plugins. The remote-server illustration retains deployment-validation scope, including exact WinTAK/server combinations.
- No operating-guide, workbook, product-manual, action-ID or timing changes. Review/rehearsal and named human acceptance still pending.


## 30 November 2026 - Briefing Draft 02 / Reference Draft 03

- Combined local-data and synchronization introductions: ATAK's existing local/offline behavior is acknowledged; the added Edge Sync behavior is synchronization across participants and later contacts. The former standalone `sync` page is consolidated into `local-data`; no incoming topic links existed in the publications.
- Replaced the generic change arrow with an explicit initial record, one edited Status field, a field-only update and the resulting receiving copy. Gray unchanged fields and highlighted changed fields make the example readable without relying only on color. It remains a conceptual example, not a TAK mapping or packet layout.
- Added a dedicated file page separating a reference, binary transfer and retained complete copy. Avoided promising automatic download timing, byte-level file deltas or universal availability.
- Named LAN, BLE and peer-to-peer Wi-Fi, with plain explanations and a concrete mixed-connection example. No device compatibility list or performance claims added.
- Rewrote security as provision identity / authenticate peer / encrypt exchange. Detailed authorization modes, cipher evidence and storage protection remain in the reference.
- Removed repeated general caveats from merging, connections, product roles, architecture and recap. Kept mechanism-defining distinctions and one platform-scope caption; reference retains release/transport/identity/endpoint qualifications.
- Both documents retain independently editable sources. No operating-course, workbook or product-manual changes. Source review remains dated 21 November; this editorial pass does not imply new release/security validation or human acceptance.


## 30 November 2026 - Briefing Draft 03

- Added concrete TAK examples: chat, position location information (PLI), and map overlays.
- Explained why field-level updates help constrained links: avoid retransmitting unchanged fields and use less bandwidth. No quantitative savings or throughput guarantee added.
- Explained file-reference benefits: discover available content without first receiving the larger file, and separate download decisions to manage bandwidth/storage. ATAK automatic-size threshold and user download controls are supported by the existing User Guide; no universal automatic or demand-only policy asserted.
- Replaced three disjoint device pairs with the same two peer devices and three parallel transport paths. Labels/descriptions are separated; simultaneous availability remains platform/configuration dependent in the existing caption. No bandwidth aggregation or all-device compatibility claim.
- Relabeled the remote application link as a Ditto peer connection inside an illustrative VPN tunnel. Text makes clear that VPN is one network-path option, not a Ditto transport requirement.
- Scope: student briefing and its review record only. Instructor reference, operating course and product guides unchanged.


## 30 November 2026 - Instructor Reference Draft 04 consistency pass

- Added chat, PLI and map overlays as concrete examples of supported TAK information.
- Added constrained-link rationale for field-level changes and bandwidth/storage/discovery rationale for separating file references from binary contents; retained lifecycle, application-mapping and availability qualifications. ATAK download controls remain the product-specific evidence.
- Named BLE/P2P Wi-Fi in the network diagram and explained simultaneous connections on one device or between a peer pair, with existing platform/concurrency validation limits retained.
- Clarified remote TCP peer connections as carried through an illustrative VPN rather than requiring a special Ditto VPN connection type. Updated server figure, security-boundary table and explanation guidance consistently.
- Instructor-reference structure and source register retained. No new source/security attestation implied. Student briefing, operating course and other product guides unchanged.
