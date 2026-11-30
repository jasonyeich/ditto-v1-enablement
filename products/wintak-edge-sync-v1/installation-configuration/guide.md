<!-- page: overview | wintak -->

# Overview

Install Ditto Edge Sync for WinTAK from a WPK, activate it with the team’s Shared Key PDL, connect to peers, and verify synchronization with ATAK.

Prepare the released plugin package, required Windows runtimes, the team’s PDL, and an activated ATAK peer. Record the network path and endpoint details before beginning.

## Installation to verified exchange

:::columns 36

![WinTAK Import Manager reports the WPK successfully imported.](assets/wpk-import-success.png)

<!-- capture: IC01 -->
WPK import success. Continue with PDL activation after installing the plugin.

:::next

Install the **WPK** by dragging it onto the WinTAK map window.

Import the team’s **Shared Key PDL**, restart **WinTAK**, and check activation before connecting to peers.

:::

Completion means a second operator can install, activate, configure, and verify exchange in both directions with an ATAK Ditto peer. Peer presence alone is not a synchronization test.

## Contents

| Install and activate | Connect and verify |
| --- | --- |
| [Prerequisites](#prerequisites) · [[page:prerequisites]] | [LAN and discovery](#lan-discovery) · [[page:lan-discovery]] |
| [Install the WPK](#installation) · [[page:installation]] | [TAK Server plugin connection](#direct-tcp) · [[page:direct-tcp]] |
| [Import the issued PDL](#import-pdl) · [[page:import-pdl]] | [Verify with ATAK](#verify-exchange) · [[page:verify-exchange]] |
| [Sync preferences](#sync-preferences) · [[page:sync-preferences]] | [Troubleshooting](#troubleshoot) · [[page:troubleshoot]]–[[page:tcp-diagnostic]] |

<!-- page: prerequisites | wintak -->

# 1 Prerequisites

Have the following software, license file and test device ready before beginning.

:::panel 444

| Required item | Preparation |
| --- | --- |
| Windows and WinTAK | Use 64-bit Windows and a WinTAK version supported by the WPK release. |
| Released package | Obtain the Ditto WinTAK **.wpk** and its release notes. |
| Windows runtimes | Install both .NET Framework 4.8.1 (plugin) and .NET 8 runtime x64 (sync service). They are separate requirements; one does not replace the other. Prepare offline installers when needed. |
| Issued PDL | Obtain the team’s **Shared Key PDL**. The ATAK peer must have a compatible identity for the same sync group. |
| ATAK Ditto peer | Use an activated, compatible plugin and issued identity for the same intended sync group. |
| Network details | Obtain the LAN/discovery profile or TCP listener address, port, mesh formation choice, and required firewall access. |

:::

:::panel 111

### Record the installed versions

Record the package filename, download location, Windows and WinTAK versions, and required installation permissions.

Record the ATAK plugin version, identity assignment, network path, and participating callsigns.

:::

Install the required runtimes before launching Ditto. If the missing-runtime dialog appears, follow page [[page:runtime-recovery]]. You do not need the .NET SDK or WinTAK SDK.

<!-- page: installation | wintak -->

# 2 Installation and first launch

Save the Ditto WPK to the Windows computer, then install it in WinTAK.

:::panel 300

:::columns 36

:::small 45

![Ditto button in the WinTAK Tools ribbon.](assets/ditto-tools-button.png)

:::

<!-- capture: IC02 -->
Open the **Tools** ribbon, then select **Ditto**.

:::next

### Install the issued WPK

1. Confirm the package filename and compatible WinTAK release. Save the **.wpk** locally.

2. Install the approved runtimes and complete any requested Windows restart.

3. Start WinTAK. Drag the WPK from File Explorer onto the **map window**.

4. Complete the installation and plugin trust prompts for the package you intended to install.

5. Open **Tools → Ditto**. Read and accept the license agreement if you agree.

:::

:::

### Confirm installation

The Ditto button appears in the **Tools** ribbon. Open it to display the dashboard. A **License Required** screen is expected until you import the team's PDL on page [[page:import-pdl]].

If the plugin does not appear, use the checks on page [[page:troubleshoot]]. If a missing-runtime dialog appears, follow page [[page:runtime-recovery]].

<!-- page: import-pdl | wintak -->

# 3 Import the issued PDL

Open WinTAK → Tools → Ditto. Keep the issued file secure and hide license tokens in captured screens.

:::panel 245

:::columns 36

![Ditto has not been activated banner with License Required and Upload PDL File button.](assets/license-required.png)

<!-- capture: IC04 -->
Select **Upload PDL File** to begin activation.

:::next

### Select and import the file

1. In **License Required**, select **Upload PDL File**.

2. In **Select PDL License File**, choose the issued **.pdl** and select **Open**.

3. Read the result. If the file fails to load, preserve the exact error and confirm the file with its issuer.

:::

:::

:::panel 195

:::columns 36

![License uploaded successfully dialog instructs the user to restart WinTAK.](assets/pdl-import-restart.png)

<!-- capture: IC05 -->
Restart WinTAK after the PDL upload succeeds.

:::next

### Restart WinTAK

1. After a successful upload, **close WinTAK completely**.

2. **Start WinTAK again** and open Tools → Ditto.

3. Check the dashboard. **No Local Peers** can be expected when no other peers are connected; it does not mean the license import failed.

:::

:::

### Verify the expected identity

Open **Settings** and confirm the Shared Key identity, App ID, Organization, and License Expires match the team assignment. If **Ditto has not been activated** remains, check the PDL and restart result before continuing.

The imported PDL is stored at **%APPDATA%\\wintak\\ditto\\identity.pdl** for the current Windows user. Protect this copy and the original; exclude them from diagnostic bundles.

<!-- page: lan-discovery | wintak -->

# 4 LAN and peer discovery

Use LAN discovery as the normal ATAK–WinTAK connection path on a shared reachable IP network. A static TCP peer is not required for this workflow. Access-point Wi-Fi is a LAN path, separate from P2P WiFi.

:::panel

### Prepare the devices and network

1. Connect WinTAK and ATAK to the same Wi-Fi or Ethernet network.

2. Confirm both devices have compatible Shared Key identities for the intended group.

3. If using Wi-Fi, check that access-point client isolation is disabled so the devices can communicate.

:::

:::panel

:::columns 36

![Transports settings showing LAN and peer discovery controls, with Save in the upper right.](assets/transport-settings.png)

LAN and discovery controls. The other selections shown are example settings, not a required profile.

:::next

### Enable LAN and check the connection

1. Open **Settings → Transports** on WinTAK and enable **LAN**.

2. Set **mDNS Discovery**, **Multicast Discovery**, and **CoT Discovery** to the values provided for your network, then select **Save**.

3. Enable LAN and the corresponding discovery settings in the ATAK Ditto plugin.

4. Return to the Ditto dashboard. Check for **Connected** and a nonzero peer count. Use **Mesh Network** (the presence viewer) to look for the other device.

5. Verify exchange with that device on page [[page:verify-exchange]]. A peer count or presence diagram alone does not confirm content delivery.

:::

:::

If the devices do not connect, use page [[page:troubleshoot]].

<!-- page: direct-tcp | wintak -->

# 4.1 Connect to the Ditto TAK Server plugin

Use this optional path when the deployment includes the **Ditto TAK Server plugin**. WinTAK initiates a Ditto TCP connection to the server plugin's listener. Ordinary ATAK–WinTAK LAN discovery does not require this step.

:::panel 200

### Obtain the server endpoint

Ask the server administrator for the reachable host IP address, externally exposed Ditto TCP port, compatible identity/mesh, and approved mesh formation setting. The server's Ditto listener must already be running and reachable through firewalls and any container port mapping.

This endpoint is separate from the standard TAK Server client connector and its certificates. Use the **Ditto listener port**, not a normal TAK client or web administration port.

:::

:::panel

:::columns 36

![TCP Client controls with IP Address, TCP Port and Mesh Formation Type fields.](assets/tcp-client-settings.png)

<!-- capture: IC09 -->
Example values only. Enter your server’s address and Ditto listener port.

:::next

### Configure WinTAK as the client

1. Open **Settings → Transports** and enable **TCP Client**.

2. Enter the server's reachable IP in **TCP IP Address** and the exposed Ditto listener port in **TCP Port**.

3. Apply the **Mesh Formation Type** provided by the server administrator, then select **Save**.

4. Check for **Connected** and a nonzero peer count. Ask the administrator to confirm the WinTAK connection to the intended mesh on the server.

:::

:::

Verify a fresh item in both directions through the bridge with a standard TAK Server client, following the TAK Server guide's group and sync-direction checks. Peer presence alone does not verify the bridge. The ATAK exercise on page [[page:verify-exchange]] checks direct Ditto exchange separately.

<!-- page: sync-preferences | wintak -->

# 5 Sync preferences and saved settings

Open **Settings → Sync Preferences** and select **Save** after making changes. Choose settings for the team's data needs; the values in screenshots are examples.

:::panel

| Setting | What to consider |
| --- | --- |
| Auto Sync | Enables normal outgoing sharing and incoming map-item/track dispatch to WinTAK. Turning it off does not disconnect Ditto. Manual publishing of selected existing items bypasses this switch. |
| Sync Time Range | Selects the age window for synchronized content: Today, 2 Days, 1 Week, 1 Month or All. Use a range that includes the content needed for the task. |
| Track Sync Time Range | Sets a separate track window; 0 uses the global time range. Check timestamps when assessing a received position. |
| Sync My Location (PLI) | Enables sharing this device's location. Confirm its callsign and position source first. |
| Display Stale Tracks | Controls display of stale received tracks. A displayed track is not necessarily a current position. |
| Sync All Chat | Enables chat inclusion in this WinTAK plugin. Keep it enabled for direct (P2P) conversations; use the Ditto room for the basic team-chat test. |
| Auto Download Size / Max File Size | The KB threshold controls automatic download; the MB limit rejects oversized files. Choose both limits with the intended files and network capacity in mind. |

:::

### Retention and advanced controls

Agree the team's retention policy before changing **Auto Remove Old Data**. Keep advanced mesh and content-filter settings at the approved profile unless the deployment specifically requires a change.

**Big Peer (Cloud)** is not needed for this local Shared Key setup. Selecting it does not add a Big Peer endpoint to an Edge Key-only identity.

### Saved settings and preference files

Ditto saves its settings in **%APPDATA%\wintak\ditto-settings.json**. Although WinTAK supports importing PREF files for its own preferences, this plugin has no verified PREF import/export workflow. ATAK Ditto preference files do not provide a documented way to configure this plugin. Use the Ditto settings screens for this procedure.

<!-- page: verify-exchange | wintak -->

# 6 Verify synchronization with ATAK

Use an ATAK device in the same Ditto group. Check the result on the receiving device after each action.

:::panel

| Check | Action and expected result |
| --- | --- |
| Map items and updates | Enable Auto Sync on both devices. Create a named marker in WinTAK, then move or rename it; confirm both results on ATAK. Repeat from ATAK to WinTAK. |
| Ditto chat | Enable Sync All Chat on WinTAK. Open Chats → Ditto, send a unique message and reply from ATAK. Confirm each on the receiver. |
| Complete files | In WinTAK, use Browse… → Publish File to Ditto for a small file; open it on ATAK. Repeat from ATAK, then download/open it in WinTAK Ditto Files. A thumbnail or filename is insufficient. |
| Optional recovery | Take one device offline, create an item on the other, reconnect and confirm the item arrives. |

:::

For the everyday controls, see [[publication:wintak-user-guide#ug-map-sharing|User Guide: share map items]], [[publication:wintak-user-guide#ug-chat|User Guide: chat and location]] and [[publication:wintak-user-guide#ug-publish|User Guide: publish files and attachments]].

Installation and connection are verified when map items and updates, chat, and complete files are received in both directions. If a check fails, use page [[page:troubleshoot]]. A connected banner alone is not a pass.

<!-- page: troubleshoot | wintak -->

# 7 Troubleshoot setup

Preserve the exact symptom before changing the package, identity, or connection settings.

:::panel 500

| Observed condition | Check and next action |
| --- | --- |
| Ditto missing from Tools | Confirm the package matches WinTAK and installation/trust completed. Inspect the WinTAK session/error log. |
| Missing .NET runtime | Follow the illustrated runtime recovery on page [[page:runtime-recovery]]. Confirm .NET 8 x64 for the issued sync service. |
| PDL import fails | Preserve the error; verify the issued file, expiration, and system date with the issuer. |
| No Local Peers | Check the other plugin, compatible identity, LAN reachability and discovery. For an explicit TCP deployment, check the remote listener. |
| TCP peer absent | Confirm the listener endpoint, active interface, address/port, firewall access, and compatible identity. |
| Connected but content absent | Check Auto Sync, filters, ranges, limits, and the receiver view. Test a fresh named item; use the recovery check below for existing map items. |
| Sync service offline | Restart WinTAK. If repeated, preserve the startup error and verify the full package and runtime. |

:::

If fresh items arrive but an existing map item is absent, use [[publication:wintak-user-guide#ug-map-sharing|User Guide: share existing map items]] to review and publish eligible candidates.

For a reproducible support record and the relevant session files, follow [[publication:wintak-user-guide#ug-logs|User Guide: collecting and retrieving logs]]. **Export Logs** opens **%APPDATA%\wintak**; it does not create a diagnostic bundle.

<!-- page: runtime-recovery | wintak -->

# 7.1 Recover a missing .NET runtime

Use this procedure if Ditto reports a missing .NET runtime or its sync service cannot start. This is separate from the plugin's .NET Framework 4.8.1 prerequisite.

:::panel

:::small 78

![Ditto missing .NET runtime dialog with Download .NET 8.0 and Close buttons. The heading says x86 while the download instruction says x64.](assets/missing-net-runtime.png)

:::

This dialog incorrectly labels the missing runtime **x86**. Install **.NET 8 Runtime for Windows x64** for the sync service.

:::

### Install the required runtime and retry

1. Obtain the release-approved **.NET 8 Runtime for Windows x64** from Microsoft or the approved offline software source. The dialog's **Download .NET 8.0** button opens Microsoft's download page.

2. On the [.NET 8 download page](https://dotnet.microsoft.com/en-us/download/dotnet/8.0), find **.NET Runtime**, then choose **Windows → Installers → x64**. Check the product and architecture before running the installer.

3. Complete the runtime installer and any requested restart. Installation permissions depend on Windows policy.

4. Close the Ditto dialog after installation, then restart WinTAK and open **Tools → Ditto**. Confirm that the runtime warning is gone and continue activation or connection checks.

Choose **.NET Runtime**, rather than the SDK. If the matching x64 .NET 8 Desktop Runtime or SDK is already installed, it includes the base runtime. These do not replace the separate .NET Framework 4.8.1 requirement.

<!-- page: tcp-diagnostic | wintak -->

# 7.2 Optional ATAK TCP diagnostic

Use this only to isolate a discovery problem between reachable ATAK and WinTAK devices, or when the deployment explicitly requires a fixed peer. Return to LAN discovery for the normal shared-network workflow.

:::panel 205

### WinTAK connects to an ATAK listener

1. On ATAK, enable the Ditto plugin's **TCP Server**. Record the device's reachable IP address and actual listener port.

2. On WinTAK, open **Settings → Transports**, enable **TCP Client**, and enter that address and port. Use the approved mesh formation setting and select **Save**.

3. Exchange a fresh marker in both directions with the ATAK device. If this succeeds after LAN discovery failed, record that result for troubleshooting.

:::

:::panel

### If WinTAK must listen instead

1. Enable WinTAK **TCP Server**. Set **Server IP Address** and **Server Port**, then **Save**.

2. **0.0.0.0** listens on all IPv4 interfaces. On ATAK, use the Windows computer's reachable IP address and matching port.

3. Permit inbound listener traffic as required and configure the ATAK Ditto **TCP Client**. Repeat the peer and marker checks.

:::

Record the original settings before this diagnostic. Afterward, restore the intended deployment profile and repeat the exchange check. A successful explicit TCP connection helps isolate discovery from basic reachability; it does not prove every discovery control works.
