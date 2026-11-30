<!-- page: overview | wintak -->

# Overview

Install Ditto Edge Sync for WinTAK, activate the issued identity, configure the connection, and verify synchronization with an ATAK Ditto peer. Use the companion User Guide for everyday operation.

Prepare the released plugin package, required Windows runtimes, the team’s PDL, and an activated ATAK peer. Record the network path and endpoint details before beginning.

## Installation to verified exchange

:::columns 36

:::placeholder 165

SCREENSHOT TO ADD  
**IC01**

Released WPK and WinTAK installation prompt

:::

:::next

Use the approved package and its release notes. Current repository guidance uses a **WPK**; an issued setup executable follows its own installer workflow.

Import the issued **PDL**, complete the required **WinTAK restart**, then finish browser sign-in or mesh selection if the identity requires it.

:::

Completion means a second operator can install, activate, configure, and verify exchange in both directions with an ATAK Ditto peer. Peer presence alone is not a synchronization test.

## Contents

| Install and activate | Connect and verify |
| --- | --- |
| [Prerequisites](#prerequisites) · [[page:prerequisites]] | [LAN and discovery](#lan-discovery) · [[page:lan-discovery]] |
| [Installation and updates](#installation) · [[page:installation]] | [Direct TCP connection](#direct-tcp) · [[page:direct-tcp]] |
| [Import the issued PDL](#import-pdl) · [[page:import-pdl]] | [Verify with ATAK](#verify-exchange) · [[page:verify-exchange]] |
| [Sign in and verify activation](#activation) · [[page:activation]] | [Troubleshoot and record](#troubleshoot) · [[page:troubleshoot]]–[[page:capture-record]] |

<!-- page: prerequisites | wintak -->

# 1 Prerequisites

Prepare the issued release and a second device before beginning. Use the release notes to confirm supported versions.

:::panel 444

| Required item | Preparation |
| --- | --- |
| Windows and WinTAK | Use the approved versions for the package. The current plugin build targets x64 and .NET Framework 4.8.1. |
| Released package | Obtain the approved WPK and release notes. If supplied an installer executable, follow that release’s instructions. |
| Windows runtimes | .NET Framework 4.8.1 and .NET 8 runtime for the x64 sync service. Prepare offline installers when needed. |
| Issued PDL | Obtain the team identity file. Authentication identities need an authorized account and access to their sign-in service. |
| ATAK Ditto peer | Use an activated, compatible plugin and issued identity for the same intended sync group. |
| Network details | Obtain the LAN/discovery profile or TCP listener address, port, mesh formation choice, and required firewall access. |

:::

:::panel 111

### Record the release baseline

Record the package filename, download location, Windows and WinTAK versions, and required installation permissions.

Record the ATAK plugin version, identity assignment, network path, and participating callsigns.

:::

Review: confirm the supported version matrix, runtime architecture, and prerequisite permissions. Developer tools and the WinTAK SDK are outside this operator procedure.

<!-- page: installation | wintak -->

# 2 Installation and first launch

Current repository guidance uses a drag-and-drop WPK. Follow the exact release notes supplied with the issued package.

:::panel 300

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC02**

WPK drop target, trust prompt, and Tools → Ditto

:::

:::next

### Install the issued WPK

1. Confirm the package filename and compatible WinTAK release. Save the **.wpk** locally.

2. Install the approved runtimes and complete any requested Windows restart.

3. Start WinTAK. Drag the WPK from File Explorer onto the **map window**.

4. Complete the installation and plugin trust prompts for the package you intended to install.

5. Open **Tools → Ditto**. Read and accept the license agreement if you agree.

:::

:::

:::panel 225

:::columns 36

:::placeholder 165

SCREENSHOT TO ADD  
**IC03**

Replacement package and update prompts

:::

:::next

### Update an existing installation

1. Record current identity details, connection and sync settings, version, and relevant content.

2. Follow the replacement package’s update instructions. Capture any replace or restart prompt.

3. Reopen Ditto, verify identity and settings, and repeat the ATAK exchange test.

:::

:::

Setup executable: close WinTAK, run the issued installer and its prerequisite prompts, then reopen WinTAK. Use one package-specific workflow.

Review: test upgrade preservation and uninstall behavior. An unactivated dashboard can be the expected first-use result; installation does not complete activation.

<!-- page: import-pdl | wintak -->

# 3 Import the issued PDL

Open WinTAK → Tools → Ditto. Keep the issued file secure and hide license tokens in captured screens.

:::panel 272

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC04**

License Required, file picker, and import result

:::

:::next

### Select and import the file

1. In **License Required**, select **Upload PDL File**.

2. In **Select PDL License File**, choose the issued **.pdl** and select **Open**.

3. Read the result. If the file fails to load, preserve the exact error and confirm the file with its issuer.

:::

:::

:::panel 214

:::columns 36

:::placeholder 154

SCREENSHOT TO ADD  
**IC05**

Upload success and required restart message

:::

:::next

### Restart WinTAK

1. After a successful upload, **close WinTAK completely**.

2. **Start WinTAK again** and open Tools → Ditto.

3. Continue to browser sign-in or mesh selection if requested. See page [[page:activation]].

:::

:::

### Verify the expected identity

Open Settings and compare Identity Type, App ID, Organization, and License Expires with the assignment. For a mesh-resolving identity, confirm the intended mesh during sign-in.

An upload success message confirms local file acceptance. Authentication-based identities still require successful sign-in. Retain the original PDL securely.

<!-- page: activation | wintak -->

# 3.1 Sign in and verify activation

Some issued identities require browser authentication after the PDL import and WinTAK restart.

:::panel 248

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC06**

Browser handoff and mesh selection, with sensitive data removed

:::

:::next

### Complete browser sign in

1. If a browser opens, use the account authorized for the issued identity.

2. Complete its sign-in prompts, then return to WinTAK.

3. If **Choose a Mesh** appears, select the assigned mesh and select **Select**. Cancelling does not finish activation.

:::

:::

:::panel 238

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC07**

Sign-in result and activated dashboard with no peers

:::

:::next

### Read the final state

1. If **Sign-in required** remains, read the detailed message. Correct the account, access, or connectivity issue.

2. Use **Retry Sign-In** when appropriate.

3. **No Local Peers** can be the expected activated state when no peers are connected. Continue to connection setup.

:::

:::

A valid PDL, completed authentication when required, and the expected identity details are the activation checks. Seeing a peer is a separate connection check; receiving content is the synchronization check.

Review: validate intended identity types, expiration, sign-in failure, and renewal/replacement. Logout is currently marked Not Implemented; do not rely on it for identity changes.

<!-- page: lan-discovery | wintak -->

# 4 LAN and peer discovery

Use this path when WinTAK and ATAK share a reachable IP network. Access-point Wi-Fi is a LAN path, separate from P2P WiFi.

:::panel 202

### Prepare the devices and network

1. Connect both devices to the exercise network. Record active addresses and callsigns.

2. Confirm compatible issued identities for the intended group, with sign-in complete when required.

3. Confirm that discovery and peer traffic can pass. Client isolation or filtering can prevent exchange.

:::

:::panel 300

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC08**

Tested WinTAK and ATAK transport settings

:::

:::next

### Apply and verify the profile

1. Open **Settings → Transports** on WinTAK and enable **LAN**.

2. Set **mDNS Discovery**, **Multicast Discovery**, and **CoT Discovery** according to the deployment profile.

3. Record the other transport/cloud settings so alternate paths are known. Select **Save**.

4. Apply corresponding ATAK settings. Find the intended peer and reported path in **Peer Details**.

:::

:::

Suggested first validation: LAN and mDNS on a shared test network, with every other path recorded. This is an exercise profile, not a statement of release defaults.

Review: independently verify discovery controls on Windows. If discovery fails, run the known-peer TCP test and record the difference. Continue with content verification on page [[page:verify-exchange]].

<!-- page: direct-tcp | wintak -->

# 4.1 Direct TCP connection

One Ditto endpoint listens and the other connects to its reachable address and port. This is separate from a traditional TAK Server CoT input.

:::panel 272

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC09**

TCP client settings and ATAK listener

:::

:::next

### WinTAK connects to an ATAK listener

1. Enable **Ditto TCP Server** on ATAK. Record the reachable address and listening port.

2. Enable WinTAK **TCP Client** in Settings → Transports.

3. Enter the remote **TCP IP Address** and **TCP Port**. Use **Candidate (Full Mesh)** for the initial test unless the plan says otherwise.

4. Select **Save** and check the intended peer.

:::

:::

:::panel 272

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC10**

WinTAK listener and ATAK client settings

:::

:::next

### ATAK connects to a WinTAK listener

1. Enable WinTAK **TCP Server**. Set **Server IP Address** and **Server Port**, then **Save**.

2. **0.0.0.0** listens on all IPv4 interfaces. On ATAK, use the Windows computer’s reachable address, not 0.0.0.0.

3. Permit inbound traffic to the listener as required. Configure ATAK’s Ditto TCP Client with the real address and matching port.

4. Check the intended peer and continue to page [[page:verify-exchange]].

:::

:::

Review Star (Direct Only) before recommending it. With SharedKey plus OIDC, the client port may be mesh-derived and read-only; resolve derivation errors using the issued plan.

<!-- page: verify-exchange | wintak -->

# 5 Verify synchronization with ATAK

Run this exercise with a second operator. Record versions, callsigns, time, identities, tested transport, and all alternate paths.

:::panel 260

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC11**

Matching named markers on both devices

:::

:::next

### Prepare and exchange map items

1. Enable **Auto Sync** on both devices. Confirm filters and time ranges allow new map items; save settings.

2. Create **WINTAK TEST 01** in WinTAK. Confirm its name and position on ATAK.

3. Move or rename it and confirm the update. Create **ATAK TEST 01** on ATAK and verify it and an update in WinTAK.

:::

:::

:::panel 250

:::columns 36

:::placeholder 175

SCREENSHOT TO ADD  
**IC12**

Chat reply and full file opened on the receiver

:::

:::next

### Exchange chat and complete files

1. Send a unique message in the **Ditto** conversation and an ATAK reply. Confirm each on the receiver.

2. In WinTAK, **Browse… → Publish File to Ditto** using a small eligible file. Locate and open the complete file on ATAK.

3. Repeat from ATAK to WinTAK. Confirm the full file in **Ditto Files**, downloading it when needed.

:::

:::

After the basic test, interrupt the tested path, create a new item, restore the path, and check delivery. Record any alternate path or action needed to finish.

Pass: operators confirm items and updates in both directions, chat, and complete files. Record failures by content type. A connected banner alone is not a pass.

<!-- page: troubleshoot | wintak -->

# 6 Troubleshoot setup

Preserve the exact symptom before changing the package, identity, or connection settings.

:::panel 543

| Observed condition | Check and next action |
| --- | --- |
| Ditto missing from Tools | Confirm the package matches WinTAK and installation/trust completed. Inspect the WinTAK session/error log. |
| Missing .NET runtime | Use the approved .NET 8 x64 runtime and restart WinTAK. The current prompt has inconsistent x86/x64 wording. |
| PDL import fails | Preserve the error; verify the issued file, expiration, and system date with the issuer. |
| Sign-in required persists | Check service access, authorized account, browser completion, mesh selection, and the detailed message. |
| No Local Peers | Check the other plugin, compatible identity, network reachability, discovery, and remote listener. |
| TCP peer absent | Confirm the listener endpoint, active interface, address/port, firewall access, and compatible identity. |
| Connected but content absent | Check Auto Sync, filters, ranges, limits, and the receiver view. Use a fresh uniquely named item. |
| Sync service offline | Restart WinTAK. If repeated, preserve the startup error and verify the full package and runtime. |

:::

Record the time/timezone and last successful step. Capture status, peers, settings, and both endpoints. Export Logs opens the WinTAK folder; follow the User Guide to preserve a reproducible session.

<!-- page: capture-record | wintak -->

# 7 Capture and validation record

Use this record during the walkthrough. Replace the named screenshot slots with captures from the agreed release.

:::panel 246

### Capture plan

| Capture | Evidence |
| --- | --- |
| IC01–IC03 | Package, installation/trust, Tools → Ditto, update prompts. |
| IC04–IC07 | PDL import, restart, sign-in/mesh selection, final activation state. |
| IC08–IC10 | Tested LAN/discovery and TCP client/listener settings. |
| IC11–IC12 | Two-way marker updates, chat replies, and complete files. |

Record tester/date, Windows and WinTAK versions, both plugin versions, identity type/group, endpoint addresses/ports, tested paths, and pass/fail for map items, chat, files, and reconnect.

:::

:::panel 268

### Resolve before publication

Confirm the release format, download location, version matrix, runtime architecture, and installation permissions.

Test upgrade preservation, uninstall, identity sign-in and renewal, mesh-derived ports, and supported transports.

Verify settings application, retention, content behavior, log collection, and support details. Reconcile displayed versions with the package.

Have a second operator complete the full procedure; record corrections and the final result.

:::

Basis: FDE-420; ATAK guide draft 18 pages 3–33; repository main 5062a6d including deployment/setup guidance and implementation. Windows/ATAK walkthroughs remain to be completed.
