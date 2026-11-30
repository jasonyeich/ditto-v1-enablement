<!-- page: overview | training -->

:::kicker

INSTRUCTOR REFERENCE  /  CONCEPTS AND ARCHITECTURE

:::

# Ditto Edge Sync v1

## Concepts and architecture

:::outcome

**PURPOSE**

A reference for instructors preparing explanations and answering questions about Ditto, synchronization, security and the v1 TAK integrations.

:::

This is background to keep at hand, not a student reading sequence or a script to deliver from beginning to end. Select the depth that answers the question. The separate Student Briefing introduces the same foundations in a broad-audience narrative.

### Find an answer

| Question | Reference |
| --- | --- |
| What is Ditto, and what does Edge Sync add? | [Ditto](#what-is-ditto) · [[page:what-is-ditto]] / [TAK products](#tak-products) · [[page:tak-products]] |
| What is retained, transferred and merged? | [Synchronization](#changing-contacts) · [[page:changing-contacts]] / [CRDTs](#crdts) · [[page:crdts]] |
| How do connections and server bridges fit? | [Network paths](#local-architecture) · [[page:local-architecture]] / [TAK Server](#server-architecture) · [[page:server-architecture]] |
| Who may participate? What is encrypted? | [Identity](#identity) · [[page:identity]] / [Security](#encryption) · [[page:encryption]] |
| How can I answer common questions clearly? | [Quick answers](#expectations) · [[page:expectations]] / [Explanation choices](#instructor-notes) · [[page:instructor-notes]] |
| Which claims still need checking? | [Technical review](#technical-review) · [[page:technical-review]] / [Sources](#sources-public) · [[page:sources-public]]-[[page:sources-internal]] |

### Scope of this reference

ATAK, WinTAK and the TAK Server plugin are the v1 integration surfaces discussed here. Architecture examples explain roles and boundaries; they are not configuration procedures, exercise instructions or evidence of tested interoperability.

:::caption

DRAFT 04 · Revised 30 November 2026; source review: 21 November 2026. Product/SDK applicability, security configuration and proposed network behavior retain the qualifications recorded in the technical review. Human content acceptance remains pending.

:::

<!-- page: what-is-ditto | training -->

:::kicker

FOUNDATIONS  /  INSTRUCTOR REFERENCE

:::

## 1 What is Ditto?

Ditto provides software that applications use to store information locally and synchronize supported data with other Ditto participants. Its SDK, or software development kit, includes an embedded database and synchronization capabilities. Edge Sync connects supported TAK information, such as chat, position location information (PLI) and map overlays, to that foundation. [S1, N1, L1]

![TAK application workflows exchange supported content with the Edge Sync integration, which uses the Ditto SDK for local data and synchronization. These are logical responsibilities rather than a process layout.](assets/logical-layers.svg)

### Three responsibilities

**Keep a local copy.** A device can work with information already held locally while separated from other peers. ATAK already has local/offline capabilities; the additional Edge Sync behavior is synchronization of supported information across compatible participants and changing contacts. That does not make remote information appear before contact or make an unrelated online service available offline.

**Exchange eligible information.** A peer is a participating Ditto instance. Peers synchronize through permitted connections; the application determines which content it represents and exposes for sharing. A phone, workstation or configured server can host a participant. [N1, L1-L3]

**Reconcile changes.** When eligible copies meet again, Ditto applies defined rules to reconcile their data. CRDTs provide the merge rules discussed in Section 4. A local copy, a connection and a synchronized result are different things. [S3, S4]

### A peer can be a later source

Once a participant holds eligible information locally, it may synchronize it with another compatible participant during a later contact. The original author need not be present. For attachments, the later source must hold the actual file as well as its reference. Retention, permissions and sharing controls still apply. [L1]

### Keep the terms separate

Ditto is not a replacement radio, an internet connection or a new map application. A radio network, Wi-Fi network or nearby device link supplies connectivity. TAK supplies the operator's map and tools. The integration connects supported TAK content to Ditto's local data and synchronization behavior. [N1, L1]

:::outcome

**TAKEAWAY**

Ask what is stored locally, which peers can meet, and which supported information they can exchange.

:::

:::caption

Source keys refer to the registers at the end. Examples explain concepts; they do not establish a release-specific data model.

:::

<!-- page: tak-products | training -->

:::kicker

PRODUCT ROLES AND TERMINOLOGY  /  INSTRUCTOR REFERENCE

:::

## 2 How does it fit into TAK?

ATAK already provides useful local map functions and configured sharing methods, including local-network exchange and TAK Server connections. Edge Sync adds another way for compatible participants to retain and exchange supported information through changing contacts. Do not begin with the claim that TAK has no offline capability or that ordinary TAK systems cannot retain data. [L1]

### The v1 integration products

<!-- table-widths: 25 43 32 -->

| Component | Role | Important boundary |
| --- | --- | --- |
| ATAK Edge Sync v1 | Adds Ditto participation to ATAK on Android; it is the core operating platform for this training. | Use a plugin matched to the ATAK build. |
| WinTAK Edge Sync v1 | Lets a Windows workstation participate with the ATAK team through its prepared network connection. | Windows UI, package and workflows differ from ATAK. |
| TAK Server Edge Sync v1 plugin | Makes the server a Ditto participant and bridges selected supported content to/from ordinary TAK Server clients. | Those clients continue using normal TAK Server delivery. |

This is v1 release-surface coverage, not a compatibility promise for every host version, transport or content type. Wider lists mentioning iTAK, TAK-X and thin cross-platform clients appear in v2 planning; do not present those as native v1 client integrations. [N1, L1-L3]

### Terminology to recognize when answering questions

**TAK Server** is the TAK service. **The Ditto TAK Server plugin** is an integration installed into it. **Ditto Server**, also called Big Peer in some materials and settings, is a different Ditto platform component. A requirement or feature of one does not automatically apply to another. [S1, L1, L3]

### What kind of information?

The v1 material covers supported chat, position location information (PLI)/tracks, map overlays and map items, and files, with platform-specific controls and limits. Seeing one marker cross a connection does not prove every TAK event or every attached file is handled the same way. The server bridge also depends on enabled data types, directions and group mappings. [L1-L3]

**Explanation guidance:** Introduce the products through their roles. Keep alternate platform names and future-version comparisons available for questions; they are not prerequisites to understanding Ditto.

<!-- page: changing-contacts | training -->

:::kicker

LOCAL DATA AND SYNCHRONIZATION  /  INSTRUCTOR REFERENCE

:::

## 3 How synchronization works

![A local copy remains on a device during separation. When compatible peers reconnect they exchange relevant updates and reconcile their copies.](assets/sync-cycle.svg)

### Local copies, changing contacts

The application works with local data. Compatible peers exchange eligible information when a permitted connection is available. Copies remain useful during separation, and retained information may later synchronize through another holder. Saving in TAK and publishing through Edge Sync can be separate actions; the workflow and settings matter. [S1, L1]

### Changes rather than repeated full replacement

For structured documents, Ditto can synchronize relevant changes at field level instead of replacing the entire document on each update. Avoiding retransmission of unchanged fields reduces the data needed for those updates, conserving bandwidth on constrained links and making better use of brief contacts. This is about the data model and synchronization protocol; it does not imply that every file transfers as a small edit or that synchronization has no overhead. [S2]

### Why separate a file reference from its contents?

A small reference can tell a device what file is available and associate it with shared content before the larger binary contents arrive. Separating these lets applications defer large transfers or obtain files as needed, helping manage bandwidth and local storage. ATAK exposes an automatic-download size threshold and user download controls; do not assume every shared file downloads immediately.

An eligible holder needs the complete file, sufficient contact time and a permitted path to supply it later. A reference alone cannot supply the file contents. [S9, L1]

### What “eventually consistent” means

Relevant replicas can reach the same resolved state after exchanging the necessary updates. It is a convergence property, not a delivery deadline. Indefinite isolation, filters, permissions, history windows, removal and unavailable files can prevent a particular receiver from obtaining particular content. [S2, S4, L1]

**Useful distinction:** Local availability, an active connection and successful synchronization are three different observations.

<!-- page: crdts | training -->

:::kicker

MERGING CHANGES  /  INSTRUCTOR DEPTH

:::

## 4 What is a CRDT?

CRDT means **Conflict-free Replicated Data Type**. It is a way of representing shared data with defined merge rules, so independently updated replicas can converge when the required information is exchanged. A replica is a local copy. “Conflict-free” describes how the data structure resolves concurrent changes; it does not mean people never disagree. [S3, S4]

### A simple model

Imagine a generic report with separate fields for a label and a note. Both replicas start with the same report, then lose contact.

| Replica A changes | Replica B changes | What the model illustrates |
| --- | --- | --- |
| Label: “East access” | Note: “Gate blocked” | Independent fields can be merged when represented with suitable field-level structures. |
| Label: “East access” | Label: “Service access” | The same field needs a defined resolution rule; the two labels do not both become the one visible value. |

This is an abstract Ditto data-model example, not a prediction of how every ATAK marker property is encoded. The plugin's mapping and update behavior determine what happens in its actual workflows. [S4, L1]

### Convergence is agreement, not correctness

If two people describe different entrances using the same record, a consistent result can still be operationally wrong. Ditto cannot decide which entrance a commander intended. Operators still check names, coordinates, times and meaning.

A consistent stored position can also be old. Synchronization does not turn a stale observation into a live measurement. A team must consider the report's age and source before acting. [L1]

### What it does not promise

CRDTs do not guarantee that every alternate edit remains visible, that the last human to press Save always wins in every application, or that a deleted item has a permanent Undo. Data types and application rules matter. For scalar values, Ditto documents deterministic winner selection; other structures have different merge semantics. [S4]

:::outcome

**TAKEAWAY**

Defined merge rules help replicas agree after independent work. Operators must still decide whether the agreed information is useful and correct.

:::

<!-- page: local-architecture | training -->

:::kicker

READING NETWORK PATHS  /  INSTRUCTOR REFERENCE

:::

## 5 Connectivity and data sharing

![Three ATAK participants with local data. The middle device uses a LAN connection to one peer and a supported BLE or peer-to-peer Wi-Fi connection to another. It synchronizes data across contacts rather than routing all IP traffic.](assets/peer-paths.svg)

### Read the roles before naming transports

Each phone represents an ATAK instance using Edge Sync and a local Ditto copy. A single phone can use multiple supported connections at the same time: for example, LAN to one peer and BLE or peer-to-peer Wi-Fi to another. A pair of peers can also have more than one transport link. The access point forwards network traffic; it does not become a Ditto peer simply by doing so. A peer carrying data is not necessarily routing arbitrary IP traffic between networks. [L1]

**LAN** means local area network, using Wi-Fi, Ethernet or an IP radio network. **BLE** (Bluetooth Low Energy) provides a Bluetooth connection between nearby devices. **P2P Wi-Fi** provides a direct link between compatible phones without joining a shared access point. **Ditto TCP** connects to a known reachable Ditto listener. Platform and issued product determine the exposed choices. [S5, L1, L2]

### Optional workstation context

WinTAK normally participates through its LAN/network connection. It can share with ATAK peers on that LAN; those peers can exchange with other phones through supported phone transports. WinTAK participation does not inherently require internet access or the TAK Server plugin. See its separate guide and the training appendix for setup variants. [L1, L2]

### Interpret a diagram carefully

Multiple available transports do not prove every pair has a direct link, or show which path carried an item. Confirm a permitted contact, compatible identities and eligible content. An isolated device cannot receive a new update until a path or later contact becomes available. [S5, L1]

This diagram explains data flow; transport concurrency and equipment behavior still require validation.

<!-- page: server-architecture | training -->

:::kicker

OPTIONAL SERVER DEPLOYMENTS  /  INSTRUCTOR REFERENCE

:::

## 6 TAK Server bridge context

![Two deployment patterns: local-LAN TAK Server with its Ditto plugin, or a remote TAK Server and plugin reached through a VPN. ATAK and/or WinTAK Ditto participants use an approved Ditto TCP listener. Standard TAK clients use their separate normal server link. Validate each issued build combination.](assets/server-variants.svg)

**Local server.** A server on the classroom LAN is a convenient training aid when a remote server is unavailable. **Remote server.** The illustrated Ditto peer connection uses TCP through a VPN (virtual private network) to reach the remote environment. The VPN is a representative network-path choice, not a required Ditto connection type; another permitted, reachable IP path can carry the peer connection.

The VPN does not replace Ditto identity, a configured listener, TAK Server client credentials or group routing. These are deployment patterns to validate, not VPN setup instructions. [L3, N3]

**Different sides of the bridge.** Ditto participants use the plugin's Ditto connection. Ordinary TAK clients use their normal server connection. The plugin maps enabled supported data across that boundary. Standard clients do not acquire all Ditto retained-data and convergence behavior merely by connecting to TAK Server. [L1, L3]

**ATAK and/or WinTAK.** Both are intended participants in these training variants. The existing setup evidence describes ATAK-to-plugin testing and WinTAK TCP separately; validate the exact WinTAK/server-plugin pair before claiming end-to-end support. Group/direction settings, supported conversations and file delivery require receiver checks. [L2, L3]

<!-- page: identity | training -->

:::kicker

TRUST AND PARTICIPATION  /  INSTRUCTOR REFERENCE

:::

## 7 Who can share with whom?

Encryption, identity, authorization and connectivity answer different questions. A readable callsign helps people identify a station; it does not grant that station access. [S8, L1]

<!-- table-widths: 24 35 41 -->

| Concept | Question | Meaning in class |
| --- | --- | --- |
| Issued identity | Which Ditto environment can this participant join? | Use the assigned identity and intended group; matching Wi-Fi or callsigns is insufficient. |
| Authentication | What proof establishes trust? | Depending on the issued mode, shared credentials or a sign-in service provide the basis. |
| Authorization | What may this participant read or change? | Depends on identity mode, product configuration and enforced rules. Do not assume per-user restrictions. |
| Licensing | Is this deployment enabled under its issued entitlement? | Valid licensing alone is not proof of a connection or successful sharing. |
| Transport | Can the intended endpoints communicate? | A compatible identity cannot create a missing network path. |

### The PDL and the QR

A Portable Ditto License file carries issued configuration used by these products. ATAK can use its supported identity QR/file workflow; WinTAK uses PDL file import and a restart. Keep provisioning material with its assigned station. A preference profile sets behavior; it is not interchangeable with the issued identity. [L1, L2]

### Offline operation and authentication

An offline shared-key arrangement uses provisioned shared trust without requiring an online sign-in service for each local exchange. Authentication-based identities may need initial sign-in and later renewal. Connectivity for identity services and connectivity for content exchange are separate concerns. Use the issued mode's expiry and recovery instructions. [S8, L1-L3]

Shared trust is not individual user identity. Do not assume a shared-key mesh can distinguish or revoke one person the way a per-user authorization system might. Likewise, TAK Server group mappings are not automatically access partitions among all peers within a v1 Ditto mesh. [L3; technical notes]

**Answer to keep ready:** A connection indicator describes a connection. It does not prove a complete local file, a unique human identity or permission to exchange every content type.

<!-- page: encryption | training -->

:::kicker

SECURITY FOUNDATIONS  /  INSTRUCTOR REFERENCE

:::

## 8 What encryption does it use?

For Ditto peer communication, the documented foundation is **TLS 1.3 (Transport Layer Security)**, with certificate-based mutual authentication: both sides establish the peer's trust, and the channel protects exchanged data. X.509 certificates are digital credentials that bind keys to the relevant identity context. [S6, N2]

TLS is the protocol, not the name of one cipher. The engineering reference lists **AES-256-GCM** and **ChaCha20-Poly1305** for peer-channel encryption. The negotiated cipher and actual deployed SDK must be confirmed before making a release-specific cryptographic guarantee. “TLS 1.3” alone is not a universal claim that every connection uses 256-bit AES. [N2]

### Ask which boundary is protected

<!-- table-widths: 28 72 -->

| Boundary | What to understand |
| --- | --- |
| Ditto peer to peer | TLS protects the channel, including when a phone transport carries it. It does not make authorized endpoint content unreadable to that endpoint. |
| Stored device data | Protection at rest is separate. Do not assume the v1 plugin enabled application-level store encryption merely because a newer SDK offers it. |
| TAK Server bridge | The server processes bridged data. Its normal TAK client connection and stored content have their own configuration and protection. |
| VPN to a remote server | An optional VPN protects its tunnel and supplies a network path carrying the Ditto peer connection. It does not replace application trust or authorization checks. |

Do not describe a multi-peer relay or server bridge as one opaque end-to-end envelope that all intermediate participants are unable to read. A peer holding the report for later delivery is participating in its data lifecycle. [N2, L1, L3]

### What about encryption at rest?

Current SDK documentation describes opt-in local-store encryption in Swift and Kotlin 5.2+, using application-supplied keys. That establishes a platform capability, not confirmation that the ATAK, WinTAK or server v1 packages use it. Device/storage encryption, local Ditto store encryption, downloaded files, logs and backups must be checked separately. [S7]

**Answer to keep ready:** Encrypted transfer protects the path. An authorized endpoint may retain readable information, so lost-device exposure depends on endpoint, storage and access protections.

<!-- page: expectations | training -->

:::kicker

QUESTIONS THAT MAY COME UP  /  QUICK REFERENCE

:::

## 9 Short answers, with boundaries

### What does Edge Sync add to ATAK's offline use?

ATAK already stores information locally. Edge Sync adds synchronization of supported information across compatible participants, including retained copies shared during later contacts. Local peer exchange can work without internet access. Initial provisioning, sign-in or renewal may have separate connectivity requirements; internet access and a peer path are different concerns. [S1, S8, L1]

### Does everything automatically reach everyone?

No. Supported content, publishing controls, compatible identity, filters/history, an available holder and sufficient contact all matter. A connected icon alone does not prove that a fresh item or file arrived. [L1-L3]

### Why can I see a file listing but not open the file?

The reference and the file contents are different. Metadata can arrive before the complete file. Verify the actual file at the receiver; a later source must possess it to supply it. [S9, L1]

### Does encryption mean nobody else can read a retained copy?

Encrypted channels protect transfer between peers. An authorized participant can process data it receives. Endpoint access and protection at rest are separate questions. See [security](#encryption) and [technical review](#technical-review). [S6, S7, N2]

### Does Auto Sync off mean the device is disconnected?

Auto Sync off is a publishing choice, not a general stop for receiving or all synchronization activity. Local visibility, shared deletion and removal of a local copy are also different operations. Use the selected build's procedures. [L1]

### Will merging decide which information is correct?

Merge rules help copies agree. They do not judge operational truth. Check the age, source and meaning of the result; a consistent stored position may be stale. See [CRDTs](#crdts). [S4, L1]

<!-- page: instructor-notes | training -->

:::kicker

EXPLANATION CHOICES  /  INSTRUCTOR REFERENCE

:::

## Answer at the needed depth

### Start with the plain explanation

“Ditto lets applications keep local data and synchronize it with compatible participants when they can communicate.” For TAK, add that Edge Sync connects supported TAK workflows to those capabilities. Expand only the part needed to answer the question. [S1, N1]

### Keep deeper detail available

| If the question is about... | Useful next layer |
| --- | --- |
| Working during separation | Local copies, later contact and the difference between stored and current information. |
| Two people editing | Defined merge rules and convergence; use the abstract CRDT example only when helpful. |
| Why information has not arrived | Eligible content, an available holder and a permitted contact; distinguish file references from complete files. |
| Security | Channel encryption, trusted participation, authorization and endpoint storage as separate concerns. |
| Additional TAK components | What the workstation or server bridge contributes, using only the relevant architecture. |

### Wording that changes the meaning

**“TAK cannot work offline.”** TAK already has local capabilities. Explain the additional sharing behavior Edge Sync contributes.

**“All edits survive.”** A consistent result does not imply every competing value stays visible. Data structures and application mappings determine the outcome.

**“Ditto requires a VPN.”** A Ditto peer connection needs a permitted network path. A VPN is one way to provide that path to a remote server; application trust, identity and authorization still apply.

**“All traffic is AES-256 end to end.”** Explain the actual channel and endpoint boundary; obtain release-specific evidence for cipher and storage guarantees.

The Student Briefing explains the mechanism first. Keep product parity, range/contact limits, competing-edit semantics and detailed storage/security qualifications here for questions. In the briefing, retain distinctions that explain the mechanism itself: structured updates versus file contents, provisioned identity versus network membership, and local copies shared through later contacts.

<!-- page: technical-review | training -->

:::kicker

INSTRUCTOR ONLY  /  TECHNICAL DEPTH AND REVIEW

:::

## Bound the technical claims

### Crypto wording to use carefully

The public SDK v4 security page identifies TLS 1.3, EC keys and signed X.509 certificates. The more detailed engineering reference separates peer TLS from cloud WebSocket negotiation, explains mutual trust and lists peer cipher choices. Its source revision is not a cryptographic attestation for the particular v1 packages in the classroom. [S6, N2]

Use “Ditto peer channels use documented TLS/certificate mechanisms” as the conceptual explanation. Before answering a procurement or security-assurance question, obtain the exact plugin/SDK versions, transport and TLS termination points, negotiated protocol/cipher, local key handling and relevant validation evidence. Do not infer certification or an all-path AES-256 guarantee from a generic overview.

### Shared credentials and identity

Shared-key mode supplies group-level trust. Possession of compatible shared credentials is different from proving a unique human identity; do not promise individual revocation or per-user read/write separation without implementation evidence. A valid license token enables entitlement but is not itself proof of a peer path. A callsign is display information. [S8, L1, L3]

### What needs release review

| Topic | Confirm before finalizing delivery claims |
| --- | --- |
| Products | Exact host/plugin/SDK versions and exposed v1 content workflows on ATAK and WinTAK. |
| Security | Actual peer TLS configuration; local store, attachment, log/backup protection; identity expiry and renewal. |
| Server variants | Local-LAN and VPN-reachable deployments; exact ATAK and/or WinTAK-to-plugin interoperability and group/direction behavior. |
| Merging | How the plugin represents/updates the properties used in demonstrations; do not infer an abstract map merge outcome. |

### Source judgment

Notion contains useful architecture and release context alongside incomplete course templates, dated summaries and v2 requirements. The product catalog explicitly separates fielded v1 from the v2 direction. The topology note combines established ideas with future components. Use those sources selectively; a newer edit date or attractive diagram is not acceptance evidence. Detailed source assessments are retained in the separate research/review record.

<!-- page: sources-public | training -->

:::kicker

REFERENCE  /  SOURCE REGISTER

:::

## Public technical sources

Read 21 November 2026. These are platform references, not a substitute for the issued v1 package's release notes. Short source keys throughout the text identify the evidence behind the explanation. URLs are clickable in the PDF.

**S1. [What is Ditto?](https://docs.ditto.live/home/about-ditto)** Local database, SDK and Ditto Server distinction. Broad availability language is qualified by path, content and lifecycle conditions.

**S2. [Syncing Data](https://docs.ditto.live/key-concepts/syncing-data)** Relevant subscriptions and field-level synchronization. Operators use plugin controls; this is not a lesson in authoring SDK queries.

**S3. [Document Model](https://docs.ditto.live/key-concepts/document-model)** Documents and CRDT representation. A generic document model does not establish the TAK plugin's per-property mapping.

**S4. [Conflict Resolution Patterns](https://docs.ditto.live/best-practices/conflict-resolution-patterns)** Deterministic merge behavior and the importance of data structures. Used for the abstract example, not a release-specific TAK conflict test.

**S5. [Mesh Networking](https://docs.ditto.live/key-concepts/mesh-networking)** Transports and changing mesh connections. Default/automatic behavior is not treated as proof of a usable classroom path.

**S6. [Certificate-Based Security - SDK v4](https://docs.ditto.live/sdk/v4/auth-and-authorization/certificate-based-security)** TLS 1.3, EC keys, certificates and trust. SDK edition is explicit; exact classroom builds still need review.

**S7. [Encryption at Rest](https://docs.ditto.live/sdk/latest/sync/encryption-at-rest)** Current opt-in capability and platform/version scope. Not evidence of activation in the v1 plugins.

**S8. [Authentication and Authorization](https://docs.ditto.live/key-concepts/authentication-and-authorization)** Distinguishes identity modes and access controls. Apply only the mode actually issued for the class.

**S9. [Large Binary Files - SDK v4](https://docs.ditto.live/sdk/v4/crud/working-with-attachments)** Attachment references and binary content. Product-level limits may be stricter than SDK limits.

<!-- page: sources-internal | training -->

:::kicker

REFERENCE  /  SOURCE REGISTER CONTINUED

:::

## Internal and v1 product sources

Internal Notion links require workspace access. Provide the appropriate product guides offline for delivery; the Student Briefing does not require learners to read engineering pages.

**N1. [TAK Edge Sync](https://app.notion.com/p/610165fb8c38494c9da3287c11bbb8dd)** Product catalog, edited 11 November 2026. Used for v1 ATAK/WinTAK/server coverage and to distinguish the v2 development direction. Mixed-version diagrams are not reused as v1 architecture.

**N2. [Ditto TLS & Security Architecture](https://app.notion.com/p/3929d9829a3280269fe0dc11845f380d)** Engineering reference, edited 28 August 2026; Notion verification state is unverified. Used for peer/channel boundaries, cipher context and the distinction from cloud transport negotiation. Exact v1 package applicability remains a review item.

**N3. [Representative TAK Customer Network](https://app.notion.com/p/3f09d9829a3281429f1cca523cf9c431)** Planning context, edited 5 October 2026. Supports the VPN-accessible lab pattern, not a completed deployment or interoperability result. No customer infrastructure details are required for the teaching diagram.

**L1. ATAK Edge Sync v1 User Guide, Review Draft 18.** Editable source in the enablement repository: sections 1 and 2 and the installation/settings appendix. Basis for supported content controls, retained peer copies, employment concepts and operational limits.

**L2. WinTAK Installation and Configuration Guide, Draft 02 conversion.** Sections on PDL/restart, activation, LAN/TCP and two-way exchange. Its release walkthrough and screenshots remain pending. Used for workstation participation, not proof of all Windows/ATAK/server combinations.

**L3. TAK Server Installation and Configuration Guide.** Converted from the Draft 03 filename with its Draft 02 footer retained. Group/direction configuration, Ditto TCP versus normal TAK links, bridge/file limits and release checklist. Edition reconciliation and live acceptance remain pending.

### Document status

Instructor-reference revision, Draft 04, 30 November 2026. No existing training actions, course timing or product procedures are changed. This reference and the separate Student Briefing each have editable sources and independent PDF builds. Content/security review, delivery rehearsal and named human acceptance remain pending.
