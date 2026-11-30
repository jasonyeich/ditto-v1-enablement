<!-- page: what-is-ditto | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# What is Ditto?

:::outcome

Ditto lets applications keep data on a device and synchronize it with other trusted participants when they can communicate.

:::

![Local data on each participant, joined by synchronization when a connection is available.](assets/what-is-ditto.svg)

Applications use Ditto as a foundation for local data and synchronization. People continue working through the application's own tools.

For TAK users, **Edge Sync** connects supported TAK information - such as chat, position location information (PLI), and map overlays - to those capabilities.

The ideas behind it are straightforward: keep a local copy, exchange relevant changes, and reconcile those changes when copies meet.

:::caption

STUDENT BRIEFING · DRAFT 03 · 30 NOVEMBER 2026

:::

<!-- page: local-data | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Local copies, shared updates

ATAK already stores information locally and supports use while disconnected. **Edge Sync adds synchronization of supported information between participating devices, including across separate contacts over time.**

A **peer** is an application participating in Ditto synchronization. Each peer holds a local copy of the data it receives.

![First, Peer A shares data with Peer B. B retains the data. Later, B shares it with Peer C while A is absent.](assets/later-contact.svg)

When compatible peers connect, they exchange relevant updates. A participant that retains a copy can become a source for another peer during a later contact.

The original author can be absent from that later exchange. Data can move through a changing group of participants rather than depending on continuous contact with its creator.

<!-- page: changes | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Exchange the changes

For structured data, Ditto can synchronize relevant changes at field level rather than repeatedly replace the entire document.

![Both devices start with Name Gate 1, Status Open, and Note North entrance. Device A changes Status to Closed. The update contains the changed status, and Device B applies it while retaining the unchanged name and note.](assets/changes.svg)

Here, one field changes: **Status goes from Open to Closed.** The update carries that change; the receiving copy keeps the name and note it already holds.

Sending the changed field avoids repeatedly transmitting the unchanged name and note. **Less data needs to cross the network**, helping conserve bandwidth on constrained links and making better use of brief connections.

:::caption

Simplified structured-data example. The highlighted field changes; the gray fields stay the same. This illustrates the concept, not a TAK-specific data format or a network-packet layout.

:::

<!-- page: files | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Sharing a file

A shared photograph has two parts: **a small reference describing the file** and **the larger file contents**.

![The small file reference arrives first, describing photo.jpg. File contents transfer separately from a peer holding them. A complete local copy can then be opened and shared later.](assets/files.svg)

### Discover what is available

The reference lets a device learn about the file and associate it with shared content without first receiving the entire file. Small references can spread even when a large download would take much longer.

### Download the contents separately

Separating the transfer lets the application defer large downloads or obtain files as needed. This helps manage bandwidth and local storage. ATAK's download controls determine which files download automatically and which are requested by the user.

### Retain and share it

Once the complete file is local, the device can open it and supply it to another participant during a later contact.

<!-- page: merge | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# When two copies change

:::outcome

Synchronization must reconcile changes, including changes made independently.

:::

![Two independently edited local copies exchange changes and reach a resolved result using defined merge rules.](assets/merge.svg)

Ditto uses **CRDTs: Conflict-free Replicated Data Types**. These data structures have defined rules that let copies reach a consistent result after they exchange the necessary updates.

Each participant applies the defined merge rules to its local copy. Once the necessary updates have been exchanged, the copies reach the same resolved state.

These rules let participants make changes independently and bring their copies back into agreement when they reconnect.

<!-- page: connections | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Connections carry the data

A single device can use multiple connection types at the same time:

![The same two Ditto peer devices have three parallel connection paths: LAN, Bluetooth Low Energy, and peer-to-peer Wi-Fi. Multiple supported connections can be active together.](assets/connections.svg)

**Local network (LAN).** Participants communicate through a network they can reach, such as Wi-Fi through an access point or an Ethernet connection.

**Bluetooth Low Energy (BLE).** Nearby devices exchange data over a Bluetooth connection.

**Peer-to-peer Wi-Fi.** Compatible phones establish a direct Wi-Fi link without joining a shared access point.

These paths belong to the same participating devices. Across a larger group, one phone can also exchange with a workstation over the LAN while using BLE or peer-to-peer Wi-Fi with other phones.

:::caption

Available connection types depend on the platform. The participating devices retain and synchronize the data; the connections carry it.

:::

<!-- page: security | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Trusted, encrypted exchange

### 1. Provide a Ditto identity

Each participant is provisioned with a **Ditto identity**, including configuration and credentials for its intended synchronization environment. Being on the same Wi-Fi network alone does not join a device to that group.

### 2. Establish trust

When peers connect, they authenticate each other using certificates, or digital credentials. The credentials establish whether they belong to a compatible trust environment.

### 3. Protect the exchange

Ditto's documented peer security uses **TLS 1.3**, which establishes an encrypted channel. Data is protected as it moves between the peers.

:::outcome

Provision the identity, authenticate the peer, then exchange data over an encrypted channel.

:::

:::caption

Encrypted transfer protects data in motion. Protection of stored copies is a separate topic covered in the instructor reference, along with identity modes and release-specific security details.

:::

<!-- page: tak | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# How does this fit into TAK?

![TAK supplies the map and workflows; Edge Sync connects supported content to the Ditto SDK, which supplies local data and synchronization.](assets/logical-layers.svg)

**TAK** provides the map, tools and operator workflows.

**Edge Sync** is the integration that connects supported TAK content to Ditto.

**Ditto** provides the underlying local database and synchronization capabilities.

**ATAK and WinTAK** host operator applications. **The TAK Server plugin** connects server-based TAK sharing with Ditto participants.

:::outcome

Edge Sync adds sharing capabilities to TAK's existing tools and connectivity. Supported information can move between participating devices through those integrations.

:::

<!-- page: architecture | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# The components in context

![Example architecture with an ATAK and WinTAK participant on a LAN, another ATAK participant through a supported phone link, and the ATAK participant reaching a remote TAK Server plugin over a VPN. The server also serves ordinary TAK clients through their separate normal TAK link.](assets/architecture.svg)

**ATAK and WinTAK** use their Edge Sync integrations to participate in Ditto data exchange. A workstation can share over a LAN with nearby ATAK participants.

**The TAK Server plugin** bridges selected supported information between Ditto participants and ordinary TAK Server clients. Those clients keep their normal TAK connection.

The remote link is a **Ditto peer connection**. In this example it travels through a **VPN (virtual private network)** to reach the server environment. A VPN is one way to provide that network path; it is not a required Ditto connection type.

:::caption

One illustrative arrangement. ATAK/WinTAK participants can exchange locally on the LAN. The remote peer connection uses a reachable network path, shown here inside a VPN.

:::

<!-- page: takeaways | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# The ideas to carry forward

:::outcome

Keep local copies. Exchange changes through available connections. Reconcile those changes when participants meet.

:::

### Data can move through changing contacts

A participant that retains shared information can become a source for another peer later.

### Different data uses different mechanisms

Structured data can synchronize at field level. Shared files have both a reference and contents that must be transferred.

### Copies can change independently

Defined merge rules bring the copies into agreement after they exchange updates.

### Identity and encryption support trusted exchange

Provisioned identities establish the basis for participation. Authenticated, encrypted channels protect peer communication.

Edge Sync brings these capabilities to supported TAK workflows.

<!-- page: sources | training -->

:::kicker

DITTO EDGE SYNC v1  /  CONCEPTS AND ARCHITECTURE

:::

# Sources and scope

This briefing introduces concepts for a broad audience. It does not specify installation steps, network configuration or release-specific security guarantees. The separate **Concepts and Architecture: Instructor Reference** contains fuller explanations, source assessments and questions to verify for the deployed release.

### Technical foundations

[What is Ditto?](https://docs.ditto.live/home/about-ditto) · Local data and synchronization.

[Syncing Data](https://docs.ditto.live/key-concepts/syncing-data) · Relevant updates and field-level synchronization.

[Document Model](https://docs.ditto.live/key-concepts/document-model) and [Conflict Resolution Patterns](https://docs.ditto.live/best-practices/conflict-resolution-patterns) · CRDTs and merge behavior.

[Mesh Networking](https://docs.ditto.live/key-concepts/mesh-networking) · Supported transport concepts.

[Certificate-Based Security - SDK v4](https://docs.ditto.live/sdk/v4/auth-and-authorization/certificate-based-security) · Documented peer-security model. [Encryption at Rest](https://docs.ditto.live/sdk/latest/sync/encryption-at-rest) is a separate capability with version and configuration requirements.

[Authentication and Authorization](https://docs.ditto.live/key-concepts/authentication-and-authorization) · Participation and access. [Large Binary Files - SDK v4](https://docs.ditto.live/sdk/v4/crud/working-with-attachments) · File references and file contents.

### TAK integration context

[TAK Edge Sync product context](https://app.notion.com/p/610165fb8c38494c9da3287c11bbb8dd) (internal), ATAK v1 User Guide Review Draft 18, WinTAK setup Draft 02 and TAK Server setup draft. The instructor reference records their applicability and pending validation.

:::caption

Underlying source review: 21 November 2026. Briefing revision: 30 November 2026. Content review, delivery rehearsal and human acceptance remain pending. Diagrams explain roles and data flow; they are not evidence of tested interoperability.

:::

