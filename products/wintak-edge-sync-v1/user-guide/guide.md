<!-- page: ug-overview | wintakuser -->

# Overview

Ditto Edge Sync brings peer-to-peer sharing to WinTAK. Exchange supported map items, position information, chat and files with compatible Ditto peers, including ATAK devices.

Use this guide for everyday operation with a team Shared Key identity. For WPK installation, PDL activation, connection setup and the initial exchange test, use [[publication:wintak-installation-configuration#overview|Installation and Configuration]].

## Starting Ditto

:::panel

1. Open the WinTAK **Tools** ribbon and select **Ditto**.

2. Read the dashboard banner and peer count. Use **Mesh Network** to look for the devices you expect to work with.

3. Choose the task below. Confirm important items and complete files on the receiving device.

:::

**License Required** means activation is needed. Follow [[publication:wintak-installation-configuration#import-pdl|Installation and Configuration: import the PDL]].

## Contents

| Sharing and reviewing content | Connections and support |
| --- | --- |
| [Dashboard and status](#ug-dashboard) · [[page:ug-dashboard]] | [Chat and location](#ug-chat) · [[page:ug-chat]] |
| [Share map items](#ug-map-sharing) · [[page:ug-map-sharing]] | [Concepts of employment](#ug-employment) · [[page:ug-employment]] |
| [Browse map items and tracks](#ug-browse) · [[page:ug-browse]] | [Collect logs](#ug-logs) · [[page:ug-logs]] |
| [Publish files and attachments](#ug-publish) · [[page:ug-publish]] | [Receive and open files](#ug-receive) · [[page:ug-receive]] |

<!-- page: ug-dashboard | wintakuser -->

# 1 Dashboard

The dashboard opens sharing tools and shows Ditto's local status. Scroll within the pane to reach controls below the visible area.

:::panel

:::columns 34

![Connected dashboard with document counts and Find Unsynced Items.](assets/dashboard.png)

Example counts show records in this device's Ditto store.

:::next

### Controls shown

**Settings** opens transport, sync, advanced and support options, plus license information.

**Tracks / Map Items** open local Ditto records for browsing.

**Chats** opens WinTAK chat.

**Files** opens Ditto Files.

**Find Unsynced Items…** lets you select existing map items for publishing.

:::

:::

For the file and attachment sharing controls farther down the dashboard, see [Publish files and attachments](#ug-publish) on page [[page:ug-publish]].

| Banner | Meaning and action |
| --- | --- |
| Ditto has not been activated | Load the team's PDL using Installation and Configuration. |
| No Local Peers | No peers are currently reported. Check the other device and connection. |
| Connected | At least one peer is reported. Confirm the intended device and content. |
| Sync service offline | Restart WinTAK. If it recurs, collect the logs on page [[page:ug-logs]]. |

A document count or connected banner does not confirm that another device received a particular item or complete file.

<!-- page: ug-chat | wintakuser -->

# 1.1 Chat and location

Use WinTAK chat for team or individual conversations. In **Settings → Sync Preferences**, enable **Auto Sync** and **Sync All Chat**, then select **Save**. Keep Sync All Chat enabled when using direct (P2P) conversations over Ditto.

:::panel

:::columns 36

![WinTAK Contacts showing the Ditto conversation and chat buttons beside individual callsigns.](assets/chat-contacts.png)

Open the Ditto room for team chat, or the chat button beside a callsign for a direct conversation.

:::next

### Send a team message

1. Select the dashboard's control beside **Chats**, or open WinTAK's chat tool.

2. Open **Ditto**, enter your message and select **SEND**.

### Send a direct message

1. In **Contacts**, find the recipient and select the chat button beside their callsign.

2. Enter your message and select **SEND**. Read the reply in that conversation.

:::

:::

:::panel

### Share your location

1. Confirm your WinTAK callsign, location source and displayed position.

2. Open **Settings → Sync Preferences**. Enable **Auto Sync** and **Sync My Location (PLI)**, then select **Save**.

3. On the other device, compare your callsign and position. Check the time before treating a displayed track as current.

:::

<!-- page: ug-map-sharing | wintakuser -->

# 1.2 Share map items

Create and edit items with the normal WinTAK tools. Use Auto Sync for ongoing sharing, or deliberately publish eligible existing items from the dashboard.

:::panel

### Automatically share a new item

1. Open **Settings → Sync Preferences**, enable **Auto Sync** and select **Save**.

2. Create a named map marker in WinTAK. Ask the receiver to confirm its name and position.

3. Move or rename the marker and confirm the update on the other device.

:::

:::panel

:::columns 46

![Sync Existing Map Items dialog with candidate checkboxes, Select None and Sync Selected.](assets/unsynced-items.png)

Review the selected items before publishing. Use **Select None** to start with an empty selection.

:::next

### Share existing map items

1. Select **Find Unsynced Items…** under **Sync Existing Map Items** on the dashboard.

2. Review the candidate list. Items start selected; use **Select None**, then check only the intended items.

3. Select **Sync Selected** and read the completion or failure message.

4. Confirm the selected items on the receiving device.

:::

:::

### Understand Auto Sync

Turning off Auto Sync keeps Ditto connected, but pauses automatic sharing and incoming map and track updates in WinTAK. Leave it enabled when you expect map updates from other devices.

**Find Unsynced Items…** publishes the items you select even when Auto Sync is off.

For time ranges and related settings, see [[publication:wintak-installation-configuration#sync-preferences|Installation and Configuration: sync preferences]].

<!-- page: ug-browse | wintakuser -->

# 1.3 Browse map items and tracks

The data browser helps you inspect records stored locally in Ditto. Use the map and the receiving device to check the operational result.

:::panel

### Find and inspect a record

1. Select the browse control beside **Map Items** or **Tracks** on the dashboard.

2. Enter a callsign, title or identifier in **Search**, then select a matching record.

3. Review its fields and time. Use **Zoom To** when available to locate it on the map.

4. If support needs the record, use **Copy JSON** and review the copied content before sharing it.

:::

### Check a displayed track

A stored track can be older than the device's current position. Compare its callsign, update time and location with the originating operator. **Display Stale Tracks** and **Track Sync Time Range** affect the view of received tracks.

### If a record is missing

Check Auto Sync, the selected time range and the content filters. Use a fresh named item to distinguish a current sharing problem from an older item outside the active range. For an existing local item, use the deliberate publishing procedure on page [[page:ug-map-sharing]].

<!-- page: ug-publish | wintakuser -->

# 1.4 Publish files and attachments

Publish a standalone file or the attachments associated with a selected map item. Check the selected content before sharing it with the group.

:::panel

:::columns 36

![Dashboard sharing controls: Find Unsynced Items, Browse, Publish File to Ditto and Select Map Item.](assets/share-controls.png)

The sharing controls are below the document counts.

:::next

### Publish a standalone file

1. Under **Publish to Ditto**, select **Browse…**.

2. Choose the file and check its displayed filename.

3. Select **Publish File to Ditto** and read the result.

4. Ask the receiver to locate and open the complete file using page [[page:ug-receive]].

:::

:::

:::panel

### Share a map item's attachments

1. Under **Share Attachment**, select **Select Map Item**, then select the intended item on the WinTAK map.

2. Review the item name and attachment filenames in the confirmation. Select **OK** to share or **Cancel** to stop.

3. Read the result and verify the item and attachments on the receiving device.

:::

If no attachments are found, check that the files are attached to that map item. A local publish result confirms the local action; check receipt with the other operator.

<!-- page: ug-receive | wintakuser -->

# 1.5 Receive and open files

A file entry or image thumbnail can arrive before its full contents. Download and open the complete file before relying on it offline.

:::panel

### Find the file

1. Select the browse control beside **Files** on the dashboard to open **Ditto Files**.

2. Check the filename, size and displayed status. Select **Refresh** if the list needs reloading.

:::

:::panel

### Download and open the complete file

1. If **Download** is offered, select it while a peer holding the file is reachable.

2. Wait for the request to finish. If it fails, restore connectivity and select **Retry**.

3. Select the file row to open it with its associated Windows application. Check whether it is the full file or only a preview.

:::

| Displayed state | Meaning |
| --- | --- |
| Metadata only | The entry is known, but file content is not yet locally available. |
| Tap to preview | An image preview is available; the complete file may still need downloading. |
| Tap to view | The full file is available locally for opening. |
| Download failed | Check connectivity and retry the download. |

**Auto Download Size (KB)** controls automatic full-file download; **Max File Size (MB)** is a separate acceptance limit. See [[publication:wintak-installation-configuration#sync-preferences|Installation and Configuration: sync preferences]]. Opening a received file and importing its contents into WinTAK are separate actions; use the appropriate WinTAK import workflow for that file type.

<!-- page: ug-employment | wintakuser -->

# 2 Concepts of employment

Choose a connection arrangement that fits the team and its available network. The same sharing tasks apply once compatible peers connect.

:::panel

:::columns 34

![Mesh Network presence viewer showing named peers and connection lines.](assets/presence-viewer.png)

Mesh Network shows devices and their connection links.

:::next

### Work within a local team

WinTAK and ATAK can share over a reachable LAN, including Wi-Fi, Ethernet or an IP network carried by compatible radios. Use the presence viewer to look for the other devices and verify actual content exchange.

### Work with intermittent connections

Peers keep local Ditto content as connections change. A device must reconnect to a peer with the relevant data to receive missing updates and full files. Before leaving connectivity, download and open files you need to carry.

:::

:::

### Reach standard TAK Server clients

The Ditto TAK Server plugin can bridge supported Ditto content to standard TAK Server clients. A WinTAK Ditto TCP connection to that plugin is distinct from WinTAK's normal TAK Server connection. Server groups and sync-direction settings determine the intended exchange.

Use [[publication:wintak-installation-configuration#direct-tcp|Installation and Configuration: the Ditto TAK Server connection]] for setup, and verify the result on a client on the other side of the bridge.

<!-- page: ug-logs | wintakuser -->

# 3 Collecting and retrieving logs

Capture the failed action and its time before changing the identity, package or settings. Keep the example small enough for another person to reproduce.

:::panel

:::columns 36

![Support settings with Debug Logging and Export Logs.](assets/support-controls.png)

Settings → Support. Export Logs opens a folder in File Explorer.

:::next

### Reproduce the problem

1. Record Windows, WinTAK and plugin versions, time/timezone, the two devices and the expected result.

2. Open **Settings → Support**. If requested by support, enable **Debug Logging**, select **Save** and reproduce the problem once.

3. Record the actual result and the last successful step. Restore the previous logging setting after collecting the session.

:::

:::

:::panel

### Collect the relevant files

1. Select **Export Logs** to open **%APPDATA%\wintak**. It opens a folder rather than making a diagnostic bundle.

2. Collect **ditto-plugin.log** and the relevant session/error files from **Logs** for the failure interval.

3. Review the files for sensitive content. Send the relevant files and your short reproduction description through the approved support channel. Exclude the PDL, license tokens and shared keys.

:::

For startup, runtime and connection symptoms, use [[publication:wintak-installation-configuration#troubleshoot|Installation and Configuration: troubleshooting]].
