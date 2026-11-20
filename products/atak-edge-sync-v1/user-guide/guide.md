<!-- page: overview | standard -->

# Overview

Ditto Edge Sync brings peer-to-peer data synchronization to ATAK. Share position information, chat, map items, photos, and files using the connections available between devices. Nearby devices can exchange content without a TAK Server.

Ditto can use Bluetooth Low Energy, P2P Wi-Fi, and LAN connections, including compatible MANET networks. Devices retain shared content locally and exchange available updates as connections form or return, supporting intermittent connectivity and devices that join later.

## Starting Ditto

:::columns 36

![Identity start](assets/03-identity-start.png)

:::next

Open Ditto from ATAK’s tools menu. If an identity is already active, the dashboard opens.

On first use, load your team’s issued identity. Tap Scan QR to scan its code, or use More options to load a PDL file or saved QR image. Complete the license and permission prompts shown on your device.

Use an issued identity for private team sharing. Community group is public and may include other nearby users.

:::

Once the dashboard opens, check Sync Status and Presence Viewer for connections. Choose Auto Sync for automatic publishing, or use Add Item and ATAK’s Send workflow to share deliberately.

## Contents

Select a topic to jump to it.

| Everyday use | Setup and configuration |
| --- | --- |
| [Dashboard and controls](#dashboard) · [[page:dashboard]] | [Installation and loading](#installation) · [[page:installation]] |
| [Browsing shared content](#map-items) · [[page:map-items]] | [Ditto identity](#identity) · [[page:identity]] |
| [Concepts of Employment](#employment-local) · [[page:employment-local]] | [Settings](#settings-transports) · [[page:settings-transports]] |
| [Collecting and retrieving logs](#logging) · [[page:logging]] | [Preference files](#preference-basics) · [[page:preference-basics]] |

<!-- page: dashboard | standard -->

# 1 Dashboard

The Ditto dashboard is the starting point for sharing and reviewing content in ATAK. Its outer controls open chat, show connections and sync status, and provide access to sharing options and settings. The content categories open the map items, photos, files, and tracks included in sync.

## Outer controls

:::panel

:::columns 36

![Dashboard controls](assets/04-dashboard-controls.svg)

:::next

| Control | Meaning |
| --- | --- |
| A Sync Status | Check connection state and file downloads. |
| B Chat | Open the Ditto group conversation. |
| C Add Content | Select items and files to share. |
| D Auto Sync | Play enables automatic sharing; Pause disables it. |
| E Presence Viewer | View peers and their connections. |
| F Settings | Open transport, sync, and support settings. |
| G Data Browser | Inspect items included in sync. |
| H About Ditto | View software and identity details. |

:::

:::

## Content categories

:::panel

:::columns 36

![Dashboard categories](assets/04-dashboard-categories.svg)

:::next

| Control | Meaning |
| --- | --- |
| I Map Items | Browse shared markers, routes, and shapes. |
| J Photos | Browse shared image files. |
| K Files | Browse other shared file types. |
| L Tracks | Browse shared location tracks. |

:::

:::

The number in parentheses shows the items in a category; a red badge highlights unseen items. Images appear under Photos on the dashboard and under Files in Data Browser. Use the categories and Data Browser to inspect sync content; use Add Content to choose what to share.

<!-- page: sync-status | compact -->

# 1.1 Sync Status

Sync Status combines connection state, local file availability, and download activity in one icon. Read the color for connection state, the white half for missing local file content, and the black sync arrows for an active download.

| Indicator | Meaning |
| --- | --- |
| ![Red icon](assets/05-indicator-1.png) Red | Ditto has not started, or its identity is not activated. |
| ![Yellow icon](assets/05-indicator-2.png) Yellow | No peers are reported as connected. Inspect connections in Presence Viewer. |
| ![Green icon](assets/05-indicator-3.png) Green | At least one peer is reported as connected. |
| ![Red White icon](assets/05-indicator-4.png) Red White<br>![Yellow White icon](assets/05-indicator-5.png) Yellow White<br>![Green White icon](assets/05-indicator-6.png) Green White | Color keeps the connection meaning shown above. White means one or more shared files are not stored locally on this device. An entry or thumbnail can be visible before the file is downloaded. |
| ![Black sync arrows icon](assets/05-indicator-7.png) Black sync arrows | File content is downloading. Read the underlying color and any white half as usual. This is separate from the Play or Pause control for Auto Sync. |

Tap Sync Status to inspect the current connection message, missing files, and download progress. A solid icon has no files flagged as missing locally; a connection does not confirm delivery of a particular item to another peer.

## 1.2 Chat

ATAK chat supports group and peer-to-peer (P2P) conversations. The dashboard’s Chat control opens Ditto group chat in the ATAK chat window, where you can read the group’s history and compose a message.

### 1.2.1 Ditto group chat

:::panel

:::columns 36

![Ditto group chat](assets/05-ditto-group-chat.png)

:::next

#### Send a group message

Type your message in the entry field above the quick-chat buttons, then tap SEND.

#### Unread messages

The red badge on the dashboard’s Chat control shows unread messages.

#### Sync All Chat

With Sync All Chat off, Ditto sync is limited to the Ditto group. Enable it to include other supported ATAK conversations; recipient rules still apply.

:::

:::

<!-- page: peer-chat | standard -->

# 1.2 Chat continued

## 1.2.2 Peer to peer chat

With Sync All Chat enabled, use the same ATAK workflow to chat with an individual. Ditto adds its enabled transports and eventual consistency to the familiar Contacts and conversation screens.

:::panel

:::columns 36

![Atak contacts](assets/06-atak-contacts.png)

ATAK Contacts

:::next

### Use ATAK Contacts

Open Contacts and use the chat icon beside the intended person, such as DAMON. Compose and send in the normal one-to-one ATAK conversation. The controls and workflow are the same as they are without Ditto.

:::

:::

:::panel

:::columns 36

![Individual chat](assets/06-individual-chat.png)

Individual ATAK conversation

:::next

### Additional transports and eventual consistency

Ditto can carry supported chat over its enabled transports. Messages can synchronize when connectivity becomes available again, providing eventual consistency while the conversation remains addressed to the selected recipient.

![Chat message](assets/06-chat-message.png)

:::

:::

Enable Sync All Chat on participating devices: Ditto Settings → Sync Preferences → Sync All Chat.

<!-- page: add-items | compact -->

# 1.3 Add Item

Use the dashboard’s + (Add Content) control to share selected content through Ditto. The Share Items dialog offers four selection methods. Choose the method that matches the item you want to share.

:::panel

:::columns 36

![Share items](assets/07-share-items.png)

:::next

| Control | Meaning |
| --- | --- |
| Map Select | Select existing items on the map. |
| Attachment | Share files attached to a map item. |
| File Select | Browse for files stored on the device. |
| Video Alias | Select entries from ATAK’s video list. |

:::

:::

## 1.3.1 Map Select

:::panel

:::columns 62

1. Tap Map Select in Share Items.

2. Tap the map items you want to share. They appear in the Select Items list.

3. Review the list. Use a trash icon to remove an item, or Clear to clear the selection. Tap Done.

4. In Share via Ditto, check the number of items and tap OK to share, or Cancel to stop.

Use Attachment below when you also need to share files attached to a map item.

:::next

![Map selection](assets/07-map-selection.png)

![Confirm map share](assets/07-confirm-map-share.png)

:::

:::

## 1.3.2 Attachment

:::panel

:::columns 62

1. Tap Attachment in Share Items.

2. At “Select item to sync attachments via Ditto”, tap the map item that contains the attachments.

3. Check the attachment count and marker name in Share via Ditto, then tap OK. This shares the map item and its attachments.

4. If Share Large File appears, review the file size and network warning. Tap Yes to share or Cancel to stop.

:::next

![Confirm attachments](assets/07-confirm-attachments.png)

Attachment confirmation

![Large file warning](assets/07-large-file-warning.png)

:::

:::

<!-- page: file-and-manual-sharing | compact -->

# 1.3.3 File Select

:::panel

:::columns 62

1. Tap File Select in Share Items to open ATAK’s file browser.

2. Browse to the folder containing the file. Select the file or files you want to share.

3. Tap OK. If a large-file warning appears, review it before choosing whether to share.

Use this method for standalone files. To share files already attached to a map item, use Attachment.

:::next

:::small 88

![File picker](assets/08-file-picker.png)

:::

:::

:::

## 1.3.4 Video Alias

:::panel

:::columns 62

1. Tap Video Alias in Share Items.

2. Select an existing ATAK video entry. Use Show URLs to view its address, then tap OK.

Ditto shares the stream’s connection details. Each receiver must be able to reach the stream directly.

:::next

![Video alias](assets/08-video-alias.png)

:::

:::

## 1.3.5 Add using existing ATAK workflows

:::panel

:::columns 62

1. Tap a map marker to open its radial menu.

2. Tap Details near the 5 o’clock position to open the Details pane.

3. Tap Send at the bottom of the Details pane.

4. In Contacts, select Ditto, then tap Send. The item is added to Ditto Sync.

Use the dashboard’s Attachment workflow when you need to explicitly share a map item’s attached files.

:::next

:::small 85

![Marker send](assets/08-marker-send.png)

:::

:::small 41

![Send to ditto](assets/08-send-to-ditto.png)

:::

:::

:::

## 1.4 Auto Sync

Auto Sync automatically shares eligible map items and track updates from this device. Content and attachment settings still apply.

| Control | Meaning |
| --- | --- |
| ![Play icon](assets/08-indicator-0.png) Play | Auto Sync is off. Tap Play to enable automatic sharing. The control changes to Pause. |
| ![Pause icon](assets/08-indicator-1.png) Pause | Auto Sync is on. Tap Pause to disable automatic sharing. The control changes to Play. |

You can still share manually with Add Item while Auto Sync is off. Pausing does not remove content already shared or stop all Ditto activity. Use Map Select to share existing items explicitly.

<!-- page: auto-sync-edits | standard -->

# 1.4 Auto Sync and shared content

Use normal ATAK tools to edit shared map items. Auto Sync controls how edits are published; deletion and visibility have their own behavior.

:::panel

### Update a shared item

Move, rename, or edit the item using the normal ATAK tools.

Auto Sync enabled: the changes are shared automatically.

Auto Sync disabled: send or add the item again to share its changes. See Section 1.3.

:::

:::panel

:::columns 36

![Delete map item](assets/09-delete-map-item.png)

Confirm the item to remove.

:::next

### Delete a shared item

Deleting a shared map item through ATAK or Ditto is shared whether Auto Sync is on or off. In Ditto item details, tap Delete and confirm with OK. Other devices receive the removal as connectivity allows.

:::

:::

:::panel

:::columns 36

![Restore map item](assets/09-restore-map-item.png)

Restore immediately, when offered.

:::next

### Immediate recovery after deletion

Restore may be offered immediately after deletion. Use it then; do not rely on a repeatable or later undo. Show All includes removed records but does not guarantee a Restore action.

:::

:::

:::panel

:::columns 36

![Overlay visibility](assets/09-overlay-visibility.png)

:::next

### Show and hide through ATAK

Use the eye controls in ATAK’s Overlay Manager: an open eye means shown; a crossed-out eye means hidden. With Sync Visibility enabled, hide/show changes are shared with participating devices. When disabled, visibility choices for existing items remain local. Devices can use different settings. Find Sync Visibility under Ditto Settings → Sync Preferences.

:::

:::

<!-- page: presence-and-browser | compact -->

# 1.5 Presence Viewer

Presence Viewer shows the peers and connection paths reported to this device. Open it from the dashboard’s people icon to see how devices are connected.

:::panel

:::columns 36

![Presence viewer](assets/10-presence-viewer.png)

:::next

| Control | Meaning |
| --- | --- |
| Me and peers | Me identifies your device. Other labeled nodes represent peers visible in the network view. |
| Connections | Lines show connection paths. A pair of peers can use more than one transport. |
| Legend | Match line colors to the named transports. Available paths depend on the settings and deployment. |
| What to check | Look for the intended peer and expected connection. Presence alone does not confirm delivery of a particular item. |

:::

:::

## About Ditto and Data Browser

Use About Ditto to review software, license, and identity information. Data Browser provides another way to inspect content included in Ditto Sync.

### About Ditto

:::panel

:::columns 36

![About versions](assets/10-about-versions.png)

:::small 68

![About identity](assets/10-about-identity.png)

:::

:::next

| Control | Meaning |
| --- | --- |
| Open | Tap the identity badge at the lower left of the dashboard to open About Ditto. |
| License | Review the license expiration and other license details. Features opens the licensed feature list. |
| Versions | Find the Ditto SDK, Plugin, Plugin Date, and Core (ATAK) versions. About ATAK opens ATAK information. |
| Help and identity | Use the User guide and support links. Scroll to review device and identity information. See the Appendix for installation and configuration. |

:::

:::

### Data Browser

:::panel

:::columns 36

![Data browser](assets/10-data-browser.png)

:::next

Open the document-shaped Data Browser button near Settings on the dashboard. Select file, mapitem, or track, then select an item to open its detail view. The file collection includes images and other files.

:::

:::

<!-- page: map-items | standard -->

# 1.6 Map Items

Open Map Items on the dashboard, or mapitem in Data Browser. The view and filter controls shown here are shared by Photos, Files, and Tracks.

:::panel

:::columns 36

![Map items browse](assets/11-map-items-browse.png)

:::next

### Browse and open

Use the view button to switch between grid and list; its icon shows the view you can switch to. Grid emphasizes symbols or previews, while list makes names easier to read. Select a tile or list entry to open its details.

:::

:::

:::panel

:::columns 36

![Map items filter or download](assets/11-map-items-filter-or-download.png)

:::next

### Filter and sort

Tap the funnel icon. Show All includes deleted records; it does not restore them. Sort Field selects the field to sort by, such as Name or Time. Asc sorts in ascending order; Dsc sorts in descending order. For Time, Dsc places newer records first.

:::

:::

:::panel

:::columns 36

![Map items item details](assets/11-map-items-item-details.png)

:::next

### Inspect and act

Review callsign, type, author, and time. Pan To (inward arrows) brings the local item into view; Details (lined page) opens its ATAK radial menu and details. Delete requires confirmation; use Restore immediately if offered after deletion. If the item is missing from the local map and Import is offered, use it before the map controls.

:::

:::

<!-- page: photos | standard -->

# 1.7 Photos

Open Photos on the dashboard. Images also appear in Data Browser’s file collection. Use the shared view and filter controls in Section 1.6.

:::panel

:::columns 36

![Photos browse](assets/12-photos-browse.png)

:::next

### Browse and inspect

Select a photo to review its type, MIME type, size, author, time, and associated map item when available. Stored locally tells you whether the complete image is on this device. A visible preview can still show stored locally as false.

:::

:::

:::panel

:::columns 36

![Photos filter or download](assets/12-photos-filter-or-download.png)

:::next

### Download the complete image

When Download is offered, tap it and check the filename in Download Ditto File. Choose OK to request the image or Cancel to stop. Wait for the transfer to complete; connectivity to a peer holding the file is needed. The same confirmation is used for other shared files.

:::

:::

:::panel

:::columns 36

![Photos item details](assets/12-photos-item-details.png)

:::next

### View and use

After download, the detail view displays the complete image. Tap the image to open ATAK’s image viewer; scroll below it for metadata. For an attached photo, Pan To and Details act on its local map item when available. Locally stored content offers Delete; use Restore immediately if offered after deletion.

:::

:::

<!-- page: files-and-tracks | compact -->

# 1.8 Files

Open Files on the dashboard to browse other shared file types. Data Browser’s file collection includes both images and other files. Shared view and filter controls are described in Section 1.6.

:::panel

:::columns 36

![Files grid](assets/13-files-grid.png)

![Files list](assets/13-files-list.png)

Files in grid and list views

:::next

### Browse and inspect

Select a file to review its type, size, author, time, local availability, and associated map item when present.

### Download and use

If stored locally is false, use Download when offered and confirm the filename. After completion, use the relevant ATAK tool or attachment viewer. Handling depends on file type. Use Restore immediately if offered after deletion.

:::

:::

## 1.9 Tracks

Open Tracks on the dashboard, or track in Data Browser. The same view, filter, and sort controls apply.

:::panel

:::columns 36

![Tracks list](assets/13-tracks-list.png)

![Track details](assets/13-track-details.png)

:::next

### Browse and inspect

Select a track by callsign or symbol, then review its callsign, type, author, and time.

### Locate and manage

Pan To locates its local map item; Details opens the ATAK radial menu and details. Use Import first if offered for a missing item. Delete requires confirmation; use Restore immediately if offered after deletion.

:::

:::

<!-- page: employment-local | standard -->

# 2 Concepts of Employment

Ditto Edge Sync can support local teams, extend radio networks, connect separated groups, and carry retained data between them. These concepts show different ways to employ those capabilities.

:::panel

## 2.1 Share within a local team

![Local team](assets/14-local-team.png)

Use this for a nearby team or command post that needs to share without a MANET or server. Devices exchange directly over available BLE, LAN, and peer-to-peer Wi-Fi connections. Multiple local links can provide alternate paths as devices move or a connection drops.

:::

:::panel

## 2.2 Use Ditto over the MANET only

![Manet only](assets/14-manet-only.png)

Use this when security requirements, policy, or operational posture call for avoiding EUD Wi-Fi and BLE. Connect devices to their MANET radios by cable and leave only Ditto LAN enabled. Even without the other transports, Ditto retains and reconciles shared updates after interruptions and lets late joiners receive retained content. The radio network carries the exchange; a TAK Server is not required.

:::

<!-- page: employment-manet | standard -->

# 2 Concepts of Employment continued

:::panel

## 2.3 Extend MANET access to nearby devices

![Extend manet](assets/15-extend-manet.png)

Use this when a team has fewer radios than devices, or when some users need freedom from a direct radio connection. One Ditto device connects to a MANET radio over LAN while nearby devices exchange with it over BLE or peer-to-peer Wi-Fi. Supported Ditto content can pass between those nearby peers and devices reached through the radio network. This extends data sharing without giving every device its own radio.

:::

:::panel

## 2.4 Bridge two MANET networks

![Bridge manets](assets/15-bridge-manets.png)

Use this to exchange Ditto content between teams on separate MANET networks. Connect one bridge device by LAN to each team’s radio, then bring the bridge devices within BLE or peer-to-peer Wi-Fi range. Each uses its wired and wireless connections together, allowing supported shared content to cross between the teams. This provides a bridge for Ditto data rather than general IP routing or transparent interoperability between the radios.

:::

<!-- page: employment-cloud | standard -->

# 2 Concepts of Employment continued

:::panel

## 2.5 Connect local teams through Big Peer

![Big peer](assets/16-big-peer.png)

Use this when separated teams need to exchange through Cloud while some devices have only local connectivity. In this example, two of ten devices connect directly to Big Peer over the internet. Their nearby peers exchange supported content through BLE, LAN, or peer-to-peer Wi-Fi. The remaining devices do not need a direct Cloud connection.

:::

:::panel

## 2.6 Ferry data between disconnected teams

![Data ferry](assets/16-data-ferry.png)

Use this when there is no simultaneous path between teams. A relief team receives a shared site assessment within range, carries the retained data, and exchanges it at a later contact. A stationary handoff device can serve teams that visit at different times. Allow contact time for transfer, and download needed files onto the carrier or handoff device before leaving.

:::

<!-- page: employment-server | standard -->

# 2 Concepts of Employment continued

:::panel

## 2.7 Bridge Ditto peers and TAK Server clients

Use this when a Ditto-equipped team needs to exchange with users connected through a traditional TAK Server. The Ditto TAK Server plugin makes the server a Ditto peer and bridges supported data between the mesh and ordinary TAK Server clients.

![Tak server bridge](assets/17-tak-server-bridge.png)

Green links are LAN connections from Ditto’s perspective; gray links are ordinary TAK Server connections.

### Share PLI across the bridge

PLI can pass between the Ditto side and the TAK Server side through the server plugin. Nearby Ditto peers can reach that bridge through other Ditto devices, without every device maintaining its own server connection.

### Deliberately share other data

Users can deliberately share supported map items and other data through the bridge. Traditional clients continue using their normal TAK Server send and share workflows. This provides a way to exchange selected content between the two groups.

### Understand the synchronization boundary

Ditto’s retained-data synchronization and eventual consistency apply among Ditto participants. Traditional TAK Server clients use normal TAK Server delivery and do not gain the full Ditto synchronization behavior through this bridge.

:::

<!-- page: logging | standard -->

# 3 Collecting and Retrieving Logs

Use saved ATAK logs for debug and sync metrics, and a Ditto export for local database state and recent activity. Collect evidence from the devices involved while reproducing the issue.

:::panel

Open Ditto Support Preferences: Ditto Settings cog → Support Preferences. Alternate route: ATAK Settings → Tool Preferences → Specific Tool Preferences → Ditto Edge Sync Preferences → Support Preferences.

:::

## 3.1 Capture debug and sync metrics logs

### Start with ATAK file logging

:::panel

:::columns 36

![Atak file logging](assets/18-atak-file-logging.png)

:::next

1. Open ATAK Settings → Support → Logging Preferences → Advanced Logging.

2. Check Enable Logcat File.

3. Clear Enable Logcat Errors only to retain debug and INFO-level messages.

Enable file logging before turning on Ditto logging and reproducing the issue.

:::

:::

### Choose the Ditto logging you need

:::panel

:::columns 36

![Ditto logging](assets/18-ditto-logging.png)

Ditto Support Preferences

:::next

Enable Debug Logging for more detailed Ditto diagnostics.

Enable Metrics Logging for sync TX/RX events and summaries. It is off by default, uses INFO-level output, and does not require Debug Logging.

Metrics Log Interval defaults to 120 seconds. Set 0 to stop periodic summaries while keeping event logging. Changes apply without restarting Ditto.

:::

:::

### Reproduce the issue and collect the session files

:::panel

:::columns 36

![Session log files](assets/18-session-log-files.png)

:::next

Reproduce the issue, then exit ATAK. In the device’s file browser, open Internal storage → atak → support → logs. Collect the session files using their timestamps; numbered filenames are shown here. Preserve them before another ATAK run can replace them. Record the callsign, time, and actions taken.

:::

:::

<!-- page: logs-and-database | compact -->

# 3 Collecting and Retrieving Logs continued

## 3.2 Export the local Ditto database

This ZIP contains local Ditto documents, state metadata, and recent activity. ATAK file logging and Metrics Logging are not required to create it.

:::panel

:::columns 36

![Export database](assets/19-export-database.png)

:::next

1. In Ditto Support Preferences, scroll to Export local Ditto database.

2. Tap it, then tap Export in the confirmation. Note the output path in the success message.

If the export control is disabled, enable Debug Logging and reopen Support Preferences.

:::

:::

:::panel

:::columns 36

![Database zip](assets/19-database-zip.png)

Example timestamped export

:::next

3. Open the file browser → Internal storage → atak → export.

4. Preserve the newly created Ditto ZIP. Use the success message’s path if it differs. An existing export can be overwritten.

:::

:::

## 3.3 Use sync metrics during an investigation

| Event | Meaning |
| --- | --- |
| `DITTO_SYNC_TX / DITTO_SYNC_RX` | Local publish / document receipt events |
| `DITTO_SYNC_METRICS` | Overall session statistics |
| `DITTO_SYNC_METRICS_COLLECTION` | Statistics for one collection |
| `DITTO_SYNC_METRICS_SESSION_START / STOP` | Metrics session boundaries |

For a two-device investigation, collect logs from both devices. Correlate document identifiers with actual content arrival: a TX entry alone does not prove that the intended peer received it. Latency comparisons depend on the devices’ clocks being aligned.

## 3.4 Preserve crash evidence

After a crash, preserve session files and crash reports in atak/support/logs. Record the time and preceding action. If reproducing the crash, enable logging as in 3.1 first. Native crashes may need engineering analysis.

Diagnostic logging uses system resources; turn it off after collection. Logs and exports may contain messages, locations, and pictures; handle them according to your organization’s policy.

<!-- page: installation | compact -->

# Installation and Ditto identity

:::panel

## 1 Install the APK

Match the APK to your ATAK version and edition (example: ATAK 5.8.0 CIV → 5.8.0-civ). In Android’s file browser, tap the APK, then Install → Done.

![Plugin apk](assets/20-plugin-apk.png)

Update: install the matching replacement APK → Update. Your identity and settings are retained.

:::

## 2 Load the plugin

### ATAK already running

:::panel

:::columns 48

1. Return to ATAK. At Load plugin: Ditto Edge Sync, tap OK.

:::next

![Load plugin running](assets/20-load-plugin-running.svg)

:::

:::

### ATAK was not running

:::panel

:::columns 48

1. Open ATAK Settings → Tool Preferences → Package Management.

2. Tap Refresh. At Sync Packages, tap OK.

3. Select the checkbox beside Ditto Edge Sync.

4. At Load Ditto Edge Sync, tap Load.

:::next

![Load package manager](assets/20-load-package-manager.svg)

:::

:::

<!-- page: identity | compact -->

# Ditto identity

## 3 Ditto Identity

## 3.1 Load a Ditto identity

An issued identity provides access to your team’s Ditto sync group.

:::panel

:::columns 60

1. Open Ditto from ATAK’s tools menu.

2. Choose the method matching your issued identity:

**QR code** Tap Scan QR and scan the issued code.

**PDL file** Tap More options → Load File, then select the issued PDL file.

**Saved QR image** Tap More options → Image, then select the saved identity QR image.

Community group is public. Use your issued identity for private team sharing.

:::next

![Load team identity](assets/21-load-team-identity.png)

![Identity options](assets/21-identity-options.png)

:::

:::

Protect issued identity QR codes and PDL files as access material.

## 3.2 Complete the first time prompts

:::panel

:::columns 60

### End user license agreement

Tap View EULA to read the agreement. If you accept, tap I agree to continue.

:::next

![Identity eula](assets/21-identity-eula.png)

:::

:::

:::panel

:::columns 60

### Auto Sync tip

The first-time tip introduces automatic and manual sharing. Tap OK to continue.

Select Do not show this hint again if you do not want the tip to appear again.

:::next

![Auto sync tip](assets/21-auto-sync-tip.png)

:::

:::

<!-- page: identity-change | compact -->

# Ditto identity

## 3 Ditto Identity continued

## 3.3 Log out or change identity

:::panel

:::columns 60

1. Open Ditto Settings → Ditto Logout.

2. On the identity information screen, tap Logout.

3. Choose whether to keep or remove the associated local content.

Keep leaves the map items and files on this device. Remove removes that local content.

After Keep or Remove, ATAK closes. Reopen ATAK to load another identity.

:::next

![Logout setting](assets/22-logout-setting.svg)

![Logout screen](assets/22-logout-screen.svg)

![Keep remove content](assets/22-keep-remove-content.svg)

:::

:::

## 3.4 Renew a license with Refresh Token

Use a valid, unexpired renewal for the same sync group, for example to extend its license period. App ID and identity type must match. Shared-key identities also require the same shared key.

:::panel

:::columns 60

1. Open Settings → Ditto Logout → Refresh Token.

2. Choose Scan QR, Load File or Image to select the issued replacement.

:::next

![Refresh token](assets/22-refresh-token.png)

:::

:::

REVIEW: Confirm successful renewal and the updated expiration on the target release.

<!-- page: identity-file-path | standard -->

# Ditto identity

## 3 Ditto Identity continued

## 3.5 Load an identity from a file path

Use the fixed startup location for manual file placement or managed delivery. ATAK can also import an identity and settings together from a Data Package, as shown in Section 5.4.

### Startup location

```text
<device shared storage>/atak/tools/ditto/identity.pdl
```

Use this exact directory and filename. A copy in Downloads is not loaded automatically.

## 3.5.1 Place the file manually

:::panel

1. Close ATAK completely.

2. Copy the issued PDL file into atak/tools/ditto in device shared storage. Name the file identity.pdl. Create the directory if needed.

3. Start ATAK and allow the plugin to load. Open Ditto and complete any identity-specific prompts.

4. Open About Ditto and confirm the expected identity and license information.

:::

This import replaces the configured Ditto identity. After a successful import, the plugin deletes identity.pdl from the startup location. Keep the issued original securely elsewhere.

### Deliver an identity and settings together

For package contents, XML examples, and the illustrated ATAK Data Package import workflow, see Section 5.4. One package can load an issued identity and apply preference settings together.

## 3.5.2 MDM delivery

Coming soon

MDM delivery guidance will be added in a future revision. The intended destination is the startup location in Section 3.5; vendor-specific workflows are not covered here.

<!-- page: settings-transports | reference -->

# Settings reference

## 4 Settings

Note: Ditto settings are also available through ATAK Settings → Tool Preferences → Specific Tool Preferences → Ditto Edge Sync Preferences.

## 4.1 Transport Settings

Open Ditto → Settings → Transports

Choose how this device connects and discovers peers. Boolean preference values use true or false.

| Setting | Description and configuration guidance | Preference-file key |
| --- | --- | --- |
| **Peer to Peer Transports** |  |  |
| Enable All | Enable LAN, Bluetooth BLE and PTP WiFi together. Turn off to select transports individually. | `ditto.transports.all` |
| LAN | Use an accessible IP network, such as Wi-Fi, MANET or USB Ethernet. | `ditto.transports.lan` |
| Bluetooth BLE | Enable Bluetooth Low Energy connections to nearby Ditto peers. | `ditto.transports.bt` |
| PTP WiFi | Enable peer to peer Wi-Fi connections. | `ditto.transports.p2pwifi` |
| **Peer Discovery** |  |  |
| mDNS | Discover peers using mDNS. Requires LAN or Enable All. | `ditto.transports.discovery.mdns` |
| Ditto Multicast Discovery | Discover peers using Ditto multicast discovery. Requires LAN or Enable All. | `ditto.transports.discovery.multicast` |
| CoT Discovery | Discover Ditto peers through CoT. Requires LAN or Enable All. | `ditto.transports.discovery.cot` |
| Blocked Subnets | Exclude selected subnets from CoT discovery. Available with CoT on and both mDNS and multicast off. Stored as a string set. | `ditto.transports.cot.blocked_subnets` |
| Clear Blocked Subnets | Clear the subnet exclusions. This is a UI action, not a preference-file setting. | — |
| **Big Peer Connection** |  |  |
| Big Peer | Enable connection to the identity’s Big Peer. Availability depends on the loaded identity. | `ditto.transports.bigpeer` |

<!-- page: settings-tcp | reference -->

# Settings reference

## 4 Settings

## 4.1 Transport Settings continued

Open Ditto → Settings → Transports

Configure direct TCP connections. Use addresses and ports appropriate to the network and remote peer.

| Setting | Description and configuration guidance | Preference-file key |
| --- | --- | --- |
| **TCP Client** |  |  |
| TCP Client | Enable a direct client connection to a remote Ditto TCP peer. | `ditto.transports.tcp.client` |
| TCP IP Address | Remote Ditto peer address. Requires TCP Client. | `ditto.transports.tcp.client.ip` |
| TCP IP Port | Remote Ditto peer port. Store the number as a String in the preference file. | `ditto.transports.tcp.client.port` |
| Mesh Formation Type | Choose candidate to let mesh formation select the connection, or force to require it. | `ditto.transports.tcp.client.type` |
| Connect to multiple Ditto Peers | Import a peer-list JSON file. The preference value contains the JSON as a String; see Section 5 for examples. | `ditto.transports.tcp.client.list.json` |
| Clear static peer list | Clear the imported multiple-peer list. This is a UI action. | — |
| **TCP Server** |  |  |
| TCP Server | Enable this device to listen for incoming Ditto TCP connections. | `ditto.transports.tcp.server` |
| TCP IP Server Address | Local listening address. 0.0.0.0 represents all IPv4 interfaces. Requires TCP Server. | `ditto.transports.tcp.server.ip` |
| TCP IP Server Port | Local listening port. Store the number as a String. Requires TCP Server. | `ditto.transports.tcp.server.port` |
| **General TCP Settings** |  |  |
| Bind Network Interface † | Bind TCP connections to a network interface. | `ditto.transports.tcp.bind_interface` |

REVIEW † Confirm this control is present in the documented 1.1.2 build.

<!-- page: settings-sync | reference -->

# Settings reference

## 4 Settings

## 4.2 Sync Preferences

Open Ditto → Settings → Sync Preferences

Control what is shared and retained. File thresholds use KB or MB as indicated; time ranges are stored as Strings.

| Setting | Description and configuration guidance | Preference-file key |
| --- | --- | --- |
| **Sync Behavior** |  |  |
| Auto Sync | Automatically share supported content as it is created or updated on this device. | `ditto.sync.autoSync` |
| Sync Time Range | Choose the age range of data to receive from peers. Preference value: milliseconds as a String. | `ditto.sync.syncTimeRange` |
| Auto Remove | Remove data older than Sync Time Range, including map items, files and track data. | `ditto.sync.autoEvict` |
| Sync Visibility | Share map-item hide/show changes. When off, visibility changes remain local. | `ditto.sync.visibility` |
| **Location and Tracks** |  |  |
| Sync My Location | Share this device’s personal location information (PLI) with Ditto peers. | `ditto.sync.myLocation` |
| Display Stale Tracks | Display stale tracks received from peers. | `ditto.sync.tracks.displayStale` |
| Track Sync Time Range | Choose the age range of track data to receive. Preference value: milliseconds as a String. | `ditto.sync.tracks.syncTimeRange` |
| **Alerts and Chat** |  |  |
| Sync Alerts | Share emergency alerts with Ditto peers. | `ditto.sync.alerts` |
| Sync All Chat | Sync all supported chat. When off, sync only the Ditto group chat. | `ditto.sync.allChat` |
| **Files and Attachments** |  |  |
| Auto Sync Quick Pics | Automatically share Quick Pic images created on this device. | `ditto.sync.file.autoSyncMarkerAttachments` |
| File Auto Download Size | Automatically download files below this threshold in KB. Store as a String. | `ditto.sync.file.autoDownloadSize` |
| File Max Size | Exclude files larger than this limit in MB from Ditto sync. Store as a String. | `ditto.sync.file.maxSize` |

<!-- page: settings-advanced | reference -->

# Settings reference

## 4 Settings

## 4.3 Advanced Preferences

Open Ditto → Settings → Advanced Preferences

These controls manage content, preference transfer, display and mesh behavior. A dash indicates a UI action.

| Setting | Description and configuration guidance | Preference-file key |
| --- | --- | --- |
| **Data and Preference Management** |  |  |
| Clear Content | Open the workflow for clearing Ditto content. | — |
| View CoT | Display the CoT XML for a selected map item. | — |
| Export Ditto Preferences | Export a preference file and QR image. See Section 5 for formats and workflows. | — |
| Import from File | Import a preference file. See Section 5 for the workflow. | — |
| Scan QR Code | Import a preference QR code rather than an identity QR code. | — |
| **Display and Sync Behavior** |  |  |
| Display Presence Distance | Show distance in the presence interface. | `ditto.ui.presence.distance` |
| Sync Only Markers | Limit map-item sync to single-point markers rather than other map types such as routes and shapes. | `ditto.sync.syncOnlyMarkers` |
| Sync TAK PLI only | Restrict sync to TAK personal location information. | `ditto.sync.pliOnly` |
| **Mesh Behavior** |  |  |
| Mesh Churn Interval | Set how often Ditto refreshes mesh connections. File values use milliseconds as a String. | `ditto.advanced.mesh.behaviour.interval` |
| Presence Multihop | Enable multihop peer presence. | `ditto.advanced.presence.multihop.enabled` |
| Max WLAN Clients | Limit automatically discovered WLAN connections. Static TCP peers are not subject to this limit. | `ditto.advanced.mesh.behaviour.wlan.clients` |
| **Peer Metadata and Other Features** |  |  |
| Enable Peer Metadata † | Identify this device as ATAK to peers. Changes take effect on the next application restart. | `ditto.advanced.peer.metadata.enabled` |
| Enable Plugin API | Allow supported plugins to synchronize data using Ditto’s plugin API. Requires an eligible license. | `ditto.advanced.api.enable` |

REVIEW † Confirm release availability. Validate churn interval file values before publishing.

<!-- page: settings-support | reference -->

# Settings reference

## 4 Settings

## 4.4 Support Preferences

Open Ditto → Settings → Support Preferences

Use this reference to locate support controls. Troubleshooting procedures remain in the User Guide.

| Setting | Description and configuration guidance | Preference-file key |
| --- | --- | --- |
| **Logging** |  |  |
| Debug Logging | Enable detailed Ditto logging. | `ditto.debug` |
| Metrics Logging † | Enable logging of document sync metrics, including transfer events and latency. | `ditto.metrics.logging.enabled` |
| Metrics Log Interval (seconds) † | Set the interval for periodic metrics summaries. 0 disables periodic summaries. Requires Metrics Logging. | `ditto.metrics.log.interval` |
| **Information and Support Actions** |  |  |
| About Ditto | View application version and contact information. | — |
| Supported Features | View the features available to the loaded identity. | — |
| User guide | Open the Ditto ATAK User Guide. | — |
| Ditto EULA | Display the Ditto end user license agreement. | — |
| Software License | Display software license information. | — |
| Reset Ditto EULA | Reset recorded EULA acceptance. See Section 5.6 for the EULA provisioning field. | — |
| Export local Ditto database | Export local logs and database content for support. | — |

REVIEW † Confirm metrics controls are present in the documented 1.1.2 build.

<!-- page: preference-basics | standard -->

# Preference files and delivery

## 5 Preference Files

## 5.1 How preference files apply

A .pref file applies settings to this device. Use the keys in Section 4 to configure transports, sync and advanced behavior without entering each value in the UI.

Included keys replace their current values. Unlisted settings retain their existing values. Importing a partial file does not reset the device to a complete baseline.

A preference profile configures settings; loading a Ditto identity is a separate workflow. The LAN example in 5.5 contains no identity or license.

## 5.2 File structure and value types

Save as UTF-8 text with the .pref extension. Each entry names a key, its Java class, and its value. Use the exact key spelling and capitalization from Section 4.

<!-- example: preference-file-example.pref -->

```xml
<?xml version="1.0" encoding="UTF-8"?>
<preferences>
  <preference version="1" name="com.atakmap.app.civ_preferences">
    <entry key="ditto.transports.lan"
      class="class java.lang.Boolean">true</entry>
    <entry key="ditto.sync.file.maxSize"
      class="class java.lang.String">8</entry>
  </preference>
</preferences>
```

Boolean: true or false. String: text, including numeric fields stored as Strings. HashSet: a set of Strings, written as nested &lt;element&gt;value&lt;/element&gt; entries. Escape XML characters in text: &amp; becomes &amp;amp; and &lt; becomes &amp;lt;.

Example: a TCP port uses String even though its value is a number. Match each key’s expected type; do not infer the type from the appearance of the value.

## Choose the container for the import workflow

ATAK CIV import: use name="com.atakmap.app.civ_preferences". The example profile was successfully imported through ATAK and through the Ditto plugin.

Plugin export: uses name="ditto_preferences". Import that export through Ditto’s Import from File control; this container did not apply through ATAK in the tested workflow.

<!-- page: preference-delivery | standard -->

# Preference files and delivery

## 5 Preference Files continued

## 5.3 Delivery and loading workflows

Copying a file onto the device does not apply it. Choose an import workflow below. For example, transfer the file by USB or download it to a folder the file browser can access.

:::panel

### Import a local file through Ditto

1. Place the supplied .pref file on the Android device.

2. Open Ditto → Settings → Advanced Preferences → Import from File.

3. Select the file. Ditto reports the number of imported preferences.

This workflow accepts the tested CIV example and the plugin’s exported container.

:::

:::panel

### Import a local file through ATAK

1. Use the ATAK CIV container shown in 5.2. Place the .pref file on the device.

2. Open ATAK’s Import tool and select the file.

3. Follow the prompt to restart ATAK.

The LAN example in 5.5 was verified with this workflow.

:::

:::panel

### Deliver preferences as a QR code

1. Display a plugin-exported preference QR code where the device can scan it.

2. Open Ditto → Settings → Advanced Preferences → Scan QR Code.

3. Scan the code. Ditto reports the number of imported preferences.

:::

:::panel

### Export a file and preference QR code

Open Ditto → Settings → Advanced Preferences → Export Ditto Preferences. Use View Now in the export confirmation to open the saved folder.

The export creates preferences.pref and qrcode.png in a timestamped ditto_pref_… folder under ATAK’s export directory. Transfer the file for local import, or display the QR image for another device to scan.

The QR uses compact key mappings to encode the settings. Scan the generated image; the full keys in Section 4 are used when writing .pref XML.

:::

ATAK Data Package: Continue with Section 5.4 for the illustrated identity and preference import workflow.

<!-- page: data-package | compact -->

# Preference files and delivery

## 5 Preference Files continued

## 5.4 Deliver with an ATAK Data Package

:::columns 36

![Package files](assets/31-package-files.png)

ZIP root; MANIFEST contains manifest.xml.

:::next

One ZIP can apply an issued identity and preferences. This example sets File Auto Download Size to 175 KB (String). Supply the issued identity.pdl. GOOGLEHybrid.xml is optional; omit its manifest entry if the file is absent.

:::

### MissionPackageExample.pref

<!-- example: MissionPackageExample.pref -->

```xml
<?xml version="1.0" standalone="yes"?>
<preferences>
  <preference version="1" name="com.atakmap.app.civ_preferences">
    <entry key="ditto.sync.file.autoDownloadSize"
      class="class java.lang.String">175</entry>
  </preference>
</preferences>
```

### MANIFEST/manifest.xml Match filenames exactly

<!-- example: MANIFEST/manifest.xml -->

```xml
<MissionPackageManifest version="2">
  <Configuration>
    <Parameter name="uid" value=""/>
    <Parameter name="name" value="MissionPackageExample"/>
    <Parameter name="onReceiveDelete" value="true"/>
  </Configuration>
  <Contents>
    <Content zipEntry="MissionPackageExample.pref" ignore="false"/>
    <Content zipEntry="GOOGLEHybrid.xml" ignore="false"/>
    <Content zipEntry="identity.pdl" ignore="false"/>
  </Contents>
</MissionPackageManifest>
```

ZIP the MANIFEST folder and included files as MissionPackageExample.zip, without an extra enclosing folder. Copy the ZIP to the device, for example into Documents.

### Import and verify

1. Open the upper-right ATAK menu → Import → Local SD.

2. Select MissionPackageExample.zip and tap OK. Select the ZIP, not an individual file.

3. Choose Copy, Move, or Use In Place when offered. Copy was used in this example.

:::gallery 3

![Import local](assets/31-import-local.png)

![Select package](assets/31-select-package.png)

![Import strategy](assets/31-import-strategy.png)

:::

4. Complete ATAK’s prompts. Open Ditto and verify the expected identity and Settings → Sync Preferences → File Auto Download Size = 175 KB.

<!-- page: lan-profile | codepage -->

# Preference files and delivery

## 5 Preference Files continued

## 5.5 Example LAN and mDNS profile

File: ditto-lan-mdns.pref. Uses LAN with mDNS; disables Bluetooth, PTP WiFi, Big Peer and direct TCP. Auto Sync and Auto Remove are off. Unlisted settings remain as-is.

<!-- example: ditto-lan-mdns.pref -->

```xml
<?xml version="1.0" encoding="UTF-8"?>
<preferences>
  <preference version="1" name="com.atakmap.app.civ_preferences">
    <entry key="ditto.transports.all" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.lan" class="class java.lang.Boolean">true</entry>
    <entry key="ditto.transports.bt" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.p2pwifi" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.discovery.mdns" class="class java.lang.Boolean">true</entry>
    <entry key="ditto.transports.discovery.multicast" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.discovery.cot" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.bigpeer" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.tcp.client" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.transports.tcp.server" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.sync.autoSync" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.sync.syncTimeRange" class="class java.lang.String">604800000</entry>
    <entry key="ditto.sync.autoEvict" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.sync.file.autoDownloadSize" class="class java.lang.String">25</entry>
    <entry key="ditto.sync.file.maxSize" class="class java.lang.String">8</entry>
    <entry key="ditto.sync.syncOnlyMarkers" class="class java.lang.Boolean">false</entry>
    <entry key="ditto.sync.pliOnly" class="class java.lang.Boolean">false</entry>
  </preference>
</preferences>
```

Apply: use Ditto’s Import from File or ATAK’s Import workflow in 5.3. The 17 entries were verified through both workflows. File limits here are 25 KB for automatic download and 8 MB maximum; these are example choices, not a statement of all release defaults.

Edit the supplied text file to create your profile. Loading an issued identity is still required.

<!-- page: peer-list | codepage -->

# Preference files and delivery

## 5 Preference Files continued

## 5.6 Multiple-peer JSON and preference entry

File: ditto-peer-list.json. Replace these example addresses with reachable Ditto TCP listeners. Each peer has an address and a mesh formation type.

<!-- example: ditto-peer-list.json -->

```json
{
  "dittoPeerList": [
    {
      "address": "tcp://192.0.2.10:4000",
      "type": "candidate"
    },
    {
      "address": "tcp://192.0.2.11:4000",
      "type": "candidate"
    }
  ]
}
```

In Settings → Transports, enable TCP Client, then use Connect to multiple Ditto Peers to select the JSON file. The control must be available to the loaded identity.

### Embed the peer list in a .pref file

Inside the &lt;preference&gt; element, store the JSON as a String. XML-escape its quotes as &amp;quot;. The entry below uses the same two example peers.

<!-- example: peer-list-entry.xml -->

```xml
<entry key="ditto.transports.tcp.client.list.json"
  class="class java.lang.String">{
  &quot;dittoPeerList&quot;: [
    {&quot;address&quot;:&quot;tcp://192.0.2.10:4000&quot;,&quot;type&quot;:&quot;candidate&quot;},
    {&quot;address&quot;:&quot;tcp://192.0.2.11:4000&quot;,&quot;type&quot;:&quot;candidate&quot;}
  ]
}</entry>
```

Include ditto.transports.tcp.client=true as a Boolean to enable TCP Client. This list adds to the individually configured TCP peer; review that address as part of the profile.

### Provisioning EULA acceptance

The existing provisioning workflow can record EULA acceptance using this Boolean entry. It controls the first-time EULA prompt; it does not load an identity.

<!-- example: eula-entry.xml -->

```xml
<entry key="ditto.pref.AgreedToEULA"
  class="class java.lang.Boolean">true</entry>
```

REVIEW: Peer-list import/export is confirmed; validate the embedded .pref example and connections.

