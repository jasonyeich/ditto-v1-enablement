<!-- page: title | slide -->

# Ditto Edge Sync <br>for TAK

:::outcome

v1 Capability Briefing

:::

:::panel

![Ditto product illustration of four devices exchanging data through a peer network.](assets/ditto-peer-network.png)

:::

:::notes

This briefing covers Ditto TAK v1 plugin capabilities. ATAK provides the primary operator experience. The TAK Server plugin adds a server peer and a bridge to traditional TAK Server clients. Audience and distribution planning belong with review metadata. Public or government-channel distribution requires the applicable review.

Sources: [PRD-224](https://linear.app/ditto/issue/PRD-224/tak-v1-capability-briefing-deck); ATAK v1 User Guide, Overview and Concepts of Employment; TAK Server Installation and Configuration, Overview.

Artwork: [DITTO - FULL PLATFORM DECK](https://docs.google.com/presentation/d/1smmzpApcebexk8C4eAIWMIkgK-_tWOn_RrNXJyJ22VQ/edit), slide 13. The cropped illustration shows generic peer networking and does not establish transport availability on every TAK host. The original aspect ratio is preserved. The platform deck, Ditto 2025 Blank Template and APFIT overview informed the second pass's visual review; broader platform/UTDF claims are outside this deck.

:::

<!-- page: atak | slide -->

# ATAK sharing through changing connections

:::columns 46

## Operators keep using<br>their ATAK tools

Edge Sync connects supported ATAK content to Ditto's local storage and peer synchronization.

Nearby peers can exchange without an internet connection or TAK Server. Retained updates can synchronize when contact returns.

:::next

![ATAK Edge Sync dashboard with map items, photos, files and tracks.](assets/atak-dashboard.png)

:::

:::notes

ATAK supplies the map, object creation tools and operator workflows. Edge Sync adds synchronization for supported content. ATAK already supports local operation. The dashboard is a supplied guide screenshot with illustrative counts and identity.

Sources: `products/atak-edge-sync-v1/user-guide/guide.md`, Overview and Dashboard; `systems/edge-sync-v1/student-briefing/guide.md`, Local copies, shared updates and How does this fit into TAK? Screenshot: ATAK guide asset `04-dashboard-controls.png`.

:::

<!-- page: content | slide -->

# Supported ATAK content

<!-- table-widths: 29.05 70.95 -->

| Information | What users can share |
| --- | --- |
| Positions and tracks | Position location information and retained track records |
| Map items | Supported markers, routes and shapes |
| Chat | Ditto group chat and supported conversations |
| Photos and files | Images, attachments and supported file content |

:::caption

Sync settings, recipient rules and file limits determine the eligible content.

:::

:::notes

This inventory follows the ATAK v1 guide. It does not imply support for every TAK object. Sync All Chat controls additional supported conversations, and recipient rules still apply. Sync Only Markers can narrow map sharing. Photos and other files can have metadata present before their bytes arrive. Alerts appear in the server's v1 data scope later in the briefing, without adding an unvalidated ATAK operator workflow.

Source: `products/atak-edge-sync-v1/user-guide/guide.md`, Chat, Map Items, Photos, Files, Tracks and Settings reference. Exact host/plugin versions and eligible feature profiles require release qualification.

:::

<!-- page: local-team | slide -->

# Local exchange without TAK Server

:::outcome

Compatible peers exchange supported information through the links they can use.

:::

:::panel

![Local ATAK peers using LAN, Bluetooth LE and P2P Wi-Fi connections.](assets/local-team.png)

:::

:::caption

Available paths depend on device support, configuration and operating policy.

:::

:::notes

A local team or command post can use supported BLE, peer-to-peer Wi-Fi and LAN connections without a MANET or TAK Server. Multiple supported links can coexist. The conceptual diagram establishes no range, throughput or tested device count. Peers require compatible identities and data scope.

Source: `products/atak-edge-sync-v1/user-guide/guide.md`, Concepts of Employment 2.1. Artwork: ATAK guide asset `14-local-team.png`.

:::

<!-- page: manet | slide -->

# A radio-connected peer can extend sharing

:::panel

![Nearby peers sharing supported Ditto data through a device connected to a MANET radio.](assets/extend-manet.png)

:::

:::columns 50

### Fewer direct radio connections

Nearby ATAK peers exchange through a device that reaches the MANET over LAN.

:::next

### Wired-only employment

A team can also use the MANET with Ditto LAN enabled and phone Wi-Fi and BLE disabled.

:::

:::notes

The radio network carries the Ditto exchange. A radio-connected device can also use supported BLE or P2P Wi-Fi paths with nearby peers. The ATAK guide also describes bridging separate MANET networks through compatible Ditto peers. These patterns move supported Ditto content rather than providing general IP routing or transparent radio interoperability. Policy and supported radio configuration govern actual employment.

Source: `products/atak-edge-sync-v1/user-guide/guide.md`, Concepts of Employment 2.2-2.4. Artwork: ATAK guide asset `15-extend-manet.png`.

:::

<!-- page: later-contacts | slide -->

# Data can move between separate contacts

:::outcome

A carrier or handoff device can retain shared content for a later exchange.

:::

:::panel

![Mobile carrier and stationary handoff examples across contacts at different times.](assets/data-ferry.png)

:::

:::caption

The carrier needs the data, including complete files, before it leaves the first contact.

:::

:::notes

Example: a relief team receives a site assessment, carries retained data and shares it with another team later. A stationary handoff peer can serve teams visiting at separate times. A simultaneous end-to-end connection is unnecessary for this sequence. The exchange still requires permitted contacts, sufficient transfer time, matching scope and retained content. This is an illustrative use case, not evidence of a tested operational deployment.

Source: `products/atak-edge-sync-v1/user-guide/guide.md`, Concepts of Employment 2.6. Artwork: ATAK guide asset `16-data-ferry.png`.

:::

<!-- page: sharing | slide -->

# Operators choose what to share

:::columns 58

![ATAK map-item selection workflow for sharing via Ditto.](assets/map-selection.png)

:::next

### Automatic sharing

Auto Sync publishes eligible content as the operator creates or updates it.

### Deliberate sharing

Add Content and ATAK's Send workflow let the operator choose items and files.

:::

:::caption

Sync preferences set the time window, content filters and file download behavior.

:::

:::notes

Describe the familiar operator choices at a briefing level. Exact controls and licensed features can vary by plugin build. Auto Sync governs eligible local publishing. Avoid generalizing WinTAK's Auto Sync behavior into ATAK. A connected peer indicator does not establish receipt of a particular item. Verify the actual content with the receiving operator.

Source: `products/atak-edge-sync-v1/user-guide/guide.md`, Dashboard, Add Content, Sending items and Settings reference. Screenshot: ATAK guide asset `07-map-selection.png`.

:::

<!-- page: files | slide -->

# Files need a complete local copy

:::panel

![A small file reference arrives first, file contents transfer separately, and a complete local copy can then serve a later contact.](assets/files.svg)

:::

:::caption

A filename or thumbnail can arrive first. Full content must download from a reachable peer holding the file.

:::

:::notes

The file reference and file contents have different transfer behavior. ATAK can automatically download files below the configured threshold or let an operator request the contents. Maximum accepted file size is a separate control. A complete local copy enables offline opening and later supply to another peer, subject to retention and lifecycle settings.

Sources: `products/atak-edge-sync-v1/user-guide/guide.md`, Photos, Files, Sync Preferences and Concepts of Employment 2.6; `systems/edge-sync-v1/student-briefing/guide.md`, Sharing a file. Artwork: the student briefing's `assets/files.svg`.

:::

<!-- page: server-bridge | slide -->

# TAK Server interoperability

:::outcome

The Ditto TAK Server plugin bridges supported data between Ditto peers and traditional TAK Server clients.

:::

:::panel

![A Ditto peer mesh connects through the TAK Server plugin to traditional TAK Server clients.](assets/tak-server-bridge.png)

:::

:::caption

Traditional clients keep their normal TAK Server connection.

:::

:::notes

The server plugin participates as a Ditto peer and converts supported v1 documents to and from TAK Server. A Ditto-equipped ATAK device uses a Ditto peer connection to the plugin. Traditional clients participate through their normal TAK Server connection without adding the Ditto client plugin. These are separate paths. Direction settings and TAK group mappings govern the exchange. Every field device need not establish an individual server uplink.

Sources: ATAK v1 User Guide, Concepts of Employment 2.7; TAK Server Installation and Configuration, Overview and Groups and synchronization; server repository README.md, Feature 1 and Feature 2. Server source baseline: `31358ac15fd1fbf1396d8aa1266e774b27e90d48`. Artwork: ATAK guide asset `17-tak-server-bridge.png`.

:::

<!-- page: bridge-data | slide -->

# The bridge follows configured data paths

<!-- table-widths: 30.37 69.63 -->

| Content | Briefing-level behavior |
| --- | --- |
| Tracks and map items | Exchange supported positions and broadcast map content |
| Chat and alerts | Bridge supported messages in the enabled directions |
| Files and attachments | Bridge file content and TAK Server Data Packages |

:::outcome

Administrators choose sync direction and TAK group mappings for the bridge.

:::

:::caption

Standard clients manually download files bridged from Ditto. In the reviewed source, those uploads receive all-groups access.

:::

:::notes

The v1 source enumerates tracks, map items, chat, alerts and files. The documented chat check uses Ditto group chat on the Ditto ATAK peer and All Chat Rooms on the standard client. Validate other chat types on the intended release. Group lists label data entering TAK Server and filter server data entering Ditto, subject to ungrouped-message policy.

Significant exception: Ditto-to-server file uploads receive all-groups visibility in the reviewed source. Group isolation must not be generalized to those files. Data Package wrapping is configurable. Traditional clients manually download bridged packages rather than receiving an automatic push.

Sources: `products/tak-server-edge-sync-v1/installation-configuration/guide.md`, Groups and sync direction and Data exchange checks; server README.md, v1 Document Capabilities; `src/main/java/tak/server/plugins/converters/FileConverter.java`, metadata group restriction TODO, at server commit `31358ac15fd1fbf1396d8aa1266e774b27e90d48`.

:::

<!-- page: persistent-peer | slide -->

# A persistent peer for later contacts

:::outcome

The TAK Server plugin can supply retained data after the originating device disconnects.

:::

:::panel

![ATAK peer A shares data with the TAK Server plugin. The server retains its local copy and supplies it to ATAK peer B during a later contact.](assets/persistent-peer.svg)

:::

:::caption

Persistent storage preserves the local store across restarts. File relay also requires complete file contents.

:::

:::notes

A persistent peer requires a running server plugin, a preserved local data directory and a reachable network path. This is not a promise of unlimited retention or high availability. Administrators preserve the Ditto directory across restarts and container replacement. With `autoFetchAttachments`, the server can obtain full file contents so peers connected only through the server can receive the bytes. A reference alone cannot relay a file. Storage sizing, retention and backup require deployment decisions. `syncDaysAgo` controls startup history rather than retention.

The depicted ATAK peers use their Ditto plugins. Peer A can be absent when peer B connects later. Traditional TAK Server clients use the separate bridge path on slide 9. Identity, enabled sync scope and history settings still apply.

Sources: TAK Server Installation and Configuration, Choose stable local storage, Choose the startup history window and Update and recover; server README.md, File Synchronization; server `conf/DittoApp.java`, `autoFetchAttachments`, at commit `31358ac15fd1fbf1396d8aa1266e774b27e90d48`. Editable illustration adapted from the student briefing's `assets/later-contact.svg`.

Scope throughout: Ditto TAK v1 plugins. Broader TAK core features and v2 Mission API capabilities remain outside this briefing. No range, throughput, scale, accreditation or device encryption-at-rest guarantee is asserted. Qualified host/plugin versions, live walkthroughs and release approval remain pending as recorded in the publication's review file.

:::
