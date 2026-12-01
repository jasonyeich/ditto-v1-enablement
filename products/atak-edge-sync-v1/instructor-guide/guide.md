<!-- page: ditto-atak-v1-training | training -->

:::kicker

COURSE  /  INSTRUCTOR GUIDE

:::

# Ditto Edge Sync v1 training

:::outcome

**LEARNING OUTCOME**

Get connected, share useful information, and keep working as contacts and assignments change.

:::

### Instructor guide

Deliver the class in that order: get every station operating, confirm real receiver results, teach the few content controls needed, then introduce the connection scenarios. Keep device assignment and isolation in this guide while learners work with the matching activity in the workbook.

<!-- table-widths: 10.71 39.29 50.0 -->

| Module | Purpose | Block |
| --- | --- | --- |
| 1 | Get connected and share | Everyone establishes a working baseline |
| 2 | Choose and share useful content | Practice publishing choices and usable content |
| 3 | Work through changing connections | Explain paths, test changes and explore ideas |
| 4 | Reset devices and get help | Rejoin, troubleshoot and hand over |

The system as currently used is naturally ATAK-centered. This course teaches core Edge Sync operation and transport concepts through ATAK, with optional WinTAK and TAK Server participation described in [Appendix A](#appendix-wintak) and [Appendix B](#appendix-tak-server).

### How to use these pages

Module 1 contains activity 1.1 and actions 1.1.1 onward. The same IDs and action titles appear in both companions. Each activity explains why it matters and its starting point. Read the expected result immediately after each action. Follow the current activity’s role description; assignments can change between activities.

### Plan time for operation

Use about four hours as the initial planning allowance for the core course, including transport exploration. Breaks, setup recovery, shared-device rotations and optional product work may require additional hours. Rehearse the selected content and equipment before scheduling; this is a rounded allowance, not a delivery-tested duration. Pause at 1.4 until every station has a working result and every learner has completed a basic operating turn.

### Pair the documents

The workbook gives learner actions; this guide supplies teaching cues and scenario setup/reset. Use [[publication:edge-sync-v1-instructor-lab-preparation#lab-overview|Instructor Lab Preparation]] to stage equipment, offline artifacts and readiness checks. Keep effective settings and rehearsal evidence in this guide’s preparation record.

<!-- page: what-ditto-edge-sync-adds | training -->

:::kicker

COURSE ORIENTATION  /  INSTRUCTOR GUIDE

:::

## What Ditto Edge Sync adds

:::caption

Instructor led discussion • Before activity 1.1

:::

### Purpose

Give learners a reason to use the tool before asking them to configure it. Deliver this opening without operating devices. Use the suggested wording below in your own voice, then begin 1.1. Slides are optional; this guide contains the required points.

### Explain the tool

“Ditto Edge Sync helps compatible ATAK devices share supported information and keep local copies as connections change. We will work with points, messages, pictures and files. You do not need to understand databases or networking to begin; we will look at what actually arrives on another device.”

### Name the problems

“Think of a teammate arriving after a briefing, groups meeting at different times, or groups using different connection methods. We will first get everyone sharing on a simple network, then change those conditions and see what the devices can do.”

### Put existing ATAK sharing in context

“ATAK already offers sharing through multicast on a suitable local network and through arrangements such as TAK Server. We are here to understand what Ditto contributes in our configured setup. We will judge that by receiver results, including later contact and a prepared mixed connection.” Do not imply existing ATAK arrangements cannot retain or distribute information; capabilities depend on their configuration.

### Set useful expectations

“The issued identity controls which sync group you join. Information still needs an available path, or a later contact, to move. Seeing a marker or photo listing does not guarantee its full file is on your device. We will check those separately.” Keep settings and transport details for the activities that use them.

### Transition to operation

“First we will open Ditto, scan your issued QR, find the dashboard and share a point and message. Once everyone has done that, we will make sharing choices and try the scenarios.” If using slides, support this opening with a field problem and a simple connection picture; avoid a settings inventory. Record kit readiness in preparation 0, rather than teaching the prep checklist to learners.

<!-- page: 0-prepare-an-operating-class | training -->

:::kicker

DELIVERY PREPARATION  /  INSTRUCTOR GUIDE

:::

## 0 Prepare an operating class

### 0.1 Assign stations and plan rotations

Plan for 10 learners, 4–10 learner Android devices, an instructor Android device and a presentation computer. Start with every available learner device connected for module 1. With four learner devices, groups of three, three, two and two can share them; use the instructor device for demonstration and partner checks. Rotate operator, receiver-verifier and observer. Record each learner’s actual operating turns. Optional computers and server access supplement the ATAK stations; plan their roles and rotations to fit the equipment available. No learner phone must remain offline during foundations.

### 0.2 Prepare one baseline card

Prepare a class LAN permitting peer communication/discovery and compatible issued identities. Inspect effective values after importing the profile. For initial ATAK practice: Enable All off; LAN and mDNS Discovery on; BLE, PTP/P2P Wi-Fi, Big Peer, TCP Client/Server and other discovery/routes off as applicable. Use Auto Sync and Sync My Location on, Sync TAK PLI Only off, and rehearsed history/retention, file limits, Sync All Chat, Sync Visibility and Quick Pic values. Record actual values on the next page. Keep native ATAK/server paths from supplying controlled test results. Before controlled scenarios, account for every additional peer and retained copy, including optional Windows stations and server bridges. During open exploration, record extra paths rather than assuming one route carried the item.

### 0.3 Bring the complete course kit

Bring matched ATAK/plugin packages; issued identity QR/PDL files and supported fallbacks; baseline and mixed profiles; a small harmless image and camera permissions; an operational Data Package; a supported GRG and reference check card; same issued QRs, reset evidence and optional replacement identities; setup, quick reference and support material available offline. Keep working recovery copies and a presentation path that does not expose identity material.

### 0.4 Establish the teaching routine

Before an activity, state the problem, point to the real devices and confirm the starting state. Demonstrate once, let operators work, then verify on the receiver. Leave room for learners to suggest a connection change and predict its effect. Use fresh content to check the idea; return to the controlled setup before assessing a specific path. Keep troubleshooting focused on the failed check. When ready for scenarios, assign temporary functional roles; callsigns are optional room labels, not a script learners must memorize.

### 0.5 Gate and reset the class deliberately

At 1.4, verify activation, expected peer and fresh received point/chat. Recover setup problems before introducing scenarios. For module 3, choose a joining/destination device from stations that already completed foundations. Disconnect it before creating fresh scenario content. Existing practice items do not prove late arrival or ferry delivery.

<!-- page: record-the-build-and-course-kit | training -->

:::kicker

DELIVERY RECORD  /  INSTRUCTOR GUIDE

:::

## Record the build and course kit

<!-- table-widths: 21.43 78.57 -->

| Delivery item | Value to complete before class |
| --- | --- |
| Build and device coverage | Date \_\_\_\_  Plugin \_\_\_\_  ATAK edition/version \_\_\_\_<br>Android/device models \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ |
| Class baseline | Profile name \_\_\_\_  LAN details \_\_\_\_<br>History/time range \_\_\_\_  Retention/Auto Remove \_\_\_\_<br>Auto-download limit \_\_\_\_  Max file size \_\_\_\_<br>Sync All Chat \_\_\_\_  Sync Visibility \_\_\_\_  Quick Pic \_\_\_\_ |
| Package verification | Exact filename/revision \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_<br>Named internal item \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ |
| GRG verification | Exact filename/revision \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_<br>Grid cell \_\_\_\_  Feature one \_\_\_\_  Feature two \_\_\_\_ |
| Optional equipment | Windows stations/roles and PDLs \_\_\_\_  Server owner/reference \_\_\_\_<br>Chosen topology, rehearsal and extra time \_\_\_\_ |
| Scenario readiness | Fresh round naming \_\_\_\_  Observation interval \_\_\_\_<br>Late-joiner rehearsal \_\_\_\_  Ferry rehearsal \_\_\_\_<br>Mixed links and alternate-route isolation \_\_\_\_ |
| Reset and help | Same QR reactivation/isolation rehearsed \_\_\_\_<br>Retained RESET peer/item \_\_\_\_  Missing-file example \_\_\_\_<br>Optional replacement group \_\_\_\_  Support contact \_\_\_\_ |

### Rehearsal record

Validate the load/identity/profile flow, dashboard state, Auto Sync off/on and edit behavior, visibility/deletion/Restore, full-file download, package import, GRG display, scenario isolation, logout/Remove and same-QR rejoin, the missing-photo example and optional reassignment on this build. Record observed differences and correct both companions together. This document’s layout checks are not device-test evidence.

### Participation record

Use the roster to record learner, operated activity IDs, receiver verification, demonstrations observed and remaining turns. The instructor can combine this with an existing class roster; distinguish Windows operating turns from observation without adding a separate assessment.

<!-- page: 1-get-connected-and-share | training -->

:::kicker

FOUNDATIONS  /  INSTRUCTOR GUIDE

:::

# 1 Get connected and share

## 1.1 Install or load Ditto

:::outcome

**LEARNING OUTCOME**

Open the matching Ditto plugin in ATAK on your assigned device.

:::

:::caption

Practice at every station

:::

**Teaching purpose**  Start by getting the tool running. You will join the class and share a simple item before working through field scenarios.

**Prepare and set up**  Prepare the matched ATAK/plugin packages, approved installation path and permission instructions. Everyone uses a station; nobody is held offline for a later scenario. Use existing installations where appropriate, while demonstrating the install branch on a suitable device.

:::step

#### 1.1.1 Check the supplied versions

Show where ATAK reports its version. Resolve a mismatch before installation; do not assume any Ditto APK fits every ATAK edition.

:::result

**Observe**  The package matches the class ATAK build, or the instructor has identified what must change.

:::

:::

:::step

#### 1.1.2 Install when needed

Demonstrate one install while learners follow the appropriate branch. Address device installation restrictions through the prepared setup process.

:::result

**Observe**  Android reports the plugin installed at the intended version.

:::

:::

:::step

#### 1.1.3 Load and open the plugin

Have each operator open Ditto themselves. Distinguish an installed APK from a plugin actually loaded by ATAK.

:::result

**Observe**  The plugin is loaded and its opening screen appears.

:::

:::

**Reset or recover**  Keep working stations at the Ditto opening screen. Pair a learner waiting on installation support with a working station so they can follow, then give that learner a turn on their assigned device when recovered.

**Debrief prompt**  What is the difference between installing the plugin and loading it in ATAK?

<!-- page: 1-2-scan-your-identity-and-join-the-class | training -->

:::kicker

FOUNDATIONS  /  INSTRUCTOR GUIDE

:::

## 1.2 Scan your identity and join the class

:::outcome

**LEARNING OUTCOME**

Activate the issued class identity and find a connected teammate.

:::

:::caption

Practice at every station

:::

**Teaching purpose**  The issued identity determines which Ditto sync group you can join. The connection profile determines how the class devices find and contact one another.

**Prepare and set up**  Use compatible issued identities for all class stations and a prepared LAN that allows peer communication/discovery. Supply a named baseline card with transport, sync and file values. Show the normal QR path first; keep alternative provisioning paths brief and need-based.

:::step

#### 1.2.1 Load your issued identity

Provide camera access and the saved-image or PDL fallback where needed. Some identity modes require internet authentication; prepare that path separately from peer connectivity.

:::result

**Observe**  The expected class identity is active without an activation or expiration error.

:::

:::

:::step

#### 1.2.2 Apply the simple class connection

Explain identity QR versus preferences QR/file. A partial preference import may leave other values unchanged. Inspect transports and content filters; use the full baseline card in preparation 0.2.

:::result

**Observe**  The displayed values match the class baseline card.

:::

:::

:::step

#### 1.2.3 Find a teammate

Have learners read the peer callsign back to each other. A green indicator or active license alone is not a successful sharing test.

:::result

**Observe**  The learner can distinguish an active identity from a connected peer.

:::

:::

**Reset or recover**  Keep all stations connected. Resolve identity, permission or discovery problems before asking those stations to prove content sharing. Do not use callsign changes as a fix for incompatible identities.

**Debrief prompt**  Which screen tells you the identity is active, and which tells you a teammate is connected?

<!-- page: 1-3-find-your-way-around-the-dashboard | training -->

:::kicker

FOUNDATIONS  /  INSTRUCTOR GUIDE

:::

## 1.3 Find your way around the dashboard

:::outcome

**LEARNING OUTCOME**

Locate the controls you will use and read their state correctly.

:::

:::caption

Guided orientation with hands on controls

:::

**Teaching purpose**  A few controls are enough to start working. Learn what they show before changing settings.

**Prepare and set up**  Use a live, release-matched dashboard for demonstration. The workbook screenshot is a locator from Combined Guides Review Draft 14. Demonstrate only controls needed in this course; defer the full settings inventory and diagnostic tools.

:::step

#### 1.3.1 Locate the everyday controls

Project the live dashboard. Ask operators to point out controls on their own device instead of only following the projection.

:::result

**Observe**  The learner can reach the sharing controls, find their partner and report the installed versions.

:::

:::

:::step

#### 1.3.2 Read Auto Sync and connection status

Compare the icon with the actual setting. Explain the white missing-file portion and transfer arrows separately. Leave Auto Sync on; Pause does not stop every transfer.

:::result

**Observe**  The learner can state the current setting and what the button will do.

:::

:::

**Reset or recover**  Return to the dashboard with Auto Sync on. Ask a learner to explain the difference between “connected” and “I opened the received file.” Correct that misconception before content practice.

**Debrief prompt**  If a peer is connected but you cannot open a photo, what would you check next?

<!-- page: 1-4-share-your-first-point-and-message | training -->

:::kicker

FOUNDATIONS  /  INSTRUCTOR GUIDE

:::

## 1.4 Share your first point and message

:::outcome

**LEARNING OUTCOME**

Demonstrate two-way receipt of fresh content before starting more complex work.

:::

:::caption

Partner practice and class readiness check

:::

**Teaching purpose**  First make the simplest exchange work. This establishes a common starting point for the class and gives you a clear example of automatic sharing.

**Prepare and set up**  This is the first class gate. All available learner devices and the instructor device can join the shared LAN. Prevent an alternate ATAK/server path from supplying the test result. Allow enough time for receiver verification and every learner’s operating turn.

:::step

#### 1.4.1 Create a point for your partner

Keep the controlled Ditto path in place. Observe the receiving screen, not just the sender’s action or a sent indicator.

:::result

**Observe**  The partner sees the fresh point with matching details.

:::

:::

:::step

#### 1.4.2 Swap the sender and receiver

Rotate device operators. If position is simulated, explain that clearly; check the same coordinate format on both devices.

:::result

**Observe**  Both devices have received new content.

:::

:::

:::step

#### 1.4.3 Acknowledge in Ditto Chat

Demonstrate group chat, keeping recipient behavior and Sync All Chat consistent with the class profile. Individual chat is outside the core activity.

:::result

**Observe**  The point and its acknowledgment can be read on the receiving devices.

:::

:::

:::step

#### 1.4.4 Confirm readiness to continue

Pause here until each station activates, connects and receives. Rotate shared devices so every learner operates before progressing. Resolve setup failures before scenarios.

:::result

**Observe**  The station has a working baseline and each learner has completed a basic operating turn.

:::

:::

**Reset or recover**  Keep the baseline configuration for module 2. The CHECK items are practice data, not prerequisites for the scenarios. Scenario content will be fresh and prepared later, after the appropriate device is disconnected.

**Debrief prompt**  Which three checks show that your station is ready? The later scenarios will show what happens when someone joins after sharing or a connection changes.

<!-- page: 2-choose-and-share-useful-content | training -->

:::kicker

CONTENT PRACTICE  /  INSTRUCTOR GUIDE

:::

# 2 Choose and share useful content

## 2.1 Choose when a new point is published

:::outcome

**LEARNING OUTCOME**

Use Auto Sync on and off deliberately, including updates to a shared point.

:::

:::caption

Partner practice

:::

**Teaching purpose**  Show automatic and selected publishing while receiving continues.

**Prepare and set up**  Use the proven baseline, fresh ordinary markers and two connected devices. Verify the current setting before each change.

:::step

#### 2.1.1 Prepare an unpublished draft

Check for alternate sharing paths, reused item names and already-shared markers. Set an observation interval appropriate to the rehearsed devices.

:::result

**Observe**  The new ordinary point is not automatically published by this workflow.

:::

:::

:::step

#### 2.1.2 Receive while automatic publishing is off

Ask which device changed its publishing setting. Receiving, chat, position behavior and relaying are not all switched off by this control.

:::result

**Observe**  The learner’s device still receives the new item.

:::

:::

:::step

#### 2.1.3 Publish the selected point

Demonstrate Done and the confirmation prompt on the selected build. Intentional sharing remains available in either Auto Sync mode.

:::result

**Observe**  The selected point arrives while the sender’s Auto Sync remains off.

:::

:::

:::step

#### 2.1.4 Republish a deliberate edit

Observe the before and after on the partner device. If release behavior differs, preserve the example and correct the procedure before delivery.

:::result

**Observe**  The receiver keeps the earlier remarks until the deliberate update arrives, then reads the revised text.

:::

:::

:::step

#### 2.1.5 Return to automatic publishing

Explain that Auto Sync off is a publishing choice, not a privacy boundary or radio-silence control. Restore the class baseline.

:::result

**Observe**  The new point arrives automatically.

:::

:::

**Reset or recover**  Restore Auto Sync on and verify a fresh point. Preserve unexpected results for diagnosis.

**Debrief prompt**  When would you publish automatically, and when would you deliberately add a point?

<!-- page: 2-2-send-a-location-linked-quick-pic | training -->

:::kicker

CONTENT PRACTICE  /  INSTRUCTOR GUIDE

:::

## 2.2 Send a location linked Quick Pic

:::outcome

**LEARNING OUTCOME**

Open a teammate’s actual photograph at the intended location.

:::

:::caption

Partner practice

:::

**Teaching purpose**  A photograph can explain an access point more clearly than a point label. The receiving teammate needs both its location and the full image.

**Prepare and set up**  Rehearse Auto Sync Quick Pic with the chosen ATAK/plugin build and baseline file limits. Use this activity to introduce full-file availability in a normal working connection, before the later separation scenarios.

:::step

#### 2.2.1 Create the Quick Pic

Prepare camera permissions and a small harmless image. Show the local result before interpreting anything on the receiver.

:::result

**Observe**  The Quick Pic contains the intended photograph and location.

:::

:::

:::step

#### 2.2.2 Open the received photograph

When a preview exists without the file, use the photo/file details to show the local state and download confirmation. A reachable peer must hold the payload.

:::result

**Observe**  The actual image opens at the intended location.

:::

:::

:::step

#### 2.2.3 Swap roles and explain the result

Discuss file size and connection capacity only as they affect the observed download. Avoid promising instant full-file delivery.

:::result

**Observe**  Both partners have checked the receiving image and can distinguish the map item from its file.

:::

:::

**Reset or recover**  Leave Auto Sync on. These practice photos may be kept for reference, but the late-joiner and ferry scenarios will use new photos that their recipients have never received.

**Debrief prompt**  How would you recognize that you have received the record but still need the photo file?

<!-- page: 2-3-share-a-photo-attached-to-an-existing-marker | training -->

:::kicker

CONTENT PRACTICE  /  INSTRUCTOR GUIDE

:::

## 2.3 Share a photo attached to an existing marker

:::outcome

**LEARNING OUTCOME**

Deliberately share a marker’s attachments and verify the link on the receiver.

:::

:::caption

Partner practice

:::

**Teaching purpose**  Adding a photo to an ordinary marker uses a different workflow from creating a Quick Pic. A teammate seeing the marker does not establish that its attached image arrived.

**Prepare and set up**  Prepare one small image and rehearse marker attachment controls on the selected build. Contrast only the two relevant actions: Quick Pic automatic sharing and deliberate sharing of attachments on an ordinary marker.

:::step

#### 2.3.1 Attach and check the image locally

Point out the marker’s name/location and the attached file. Preserve that relationship through the demonstration.

:::result

**Observe**  The intended image opens from the correct marker on the learner’s device.

:::

:::

:::step

#### 2.3.2 Choose its attachments in Ditto

Use the attachment path explicitly. Map Select alone is not the exercise for proving attached files were shared.

:::result

**Observe**  The selected marker and its attachments are offered through the deliberate attachment workflow.

:::

:::

:::step

#### 2.3.3 Verify on the receiving device

If it fails, identify whether the marker, file record, local file or attachment relationship is missing before changing settings.

:::result

**Observe**  The receiver opens the correct photo from the intended marker.

:::

:::

**Reset or recover**  Keep practice data available. Return to the dashboard. Do not turn a successful marker-only result into a claimed attachment transfer.

**Debrief prompt**  Which action would you use when the photo is already attached to an ordinary marker?

<!-- page: 2-4-use-a-shared-briefing-and-reference-grid | training -->

:::kicker

CONTENT PRACTICE  /  INSTRUCTOR GUIDE

:::

## 2.4 Use a shared briefing and reference grid

:::outcome

**LEARNING OUTCOME**

Transfer the supplied files and use their contents together in ATAK.

:::

:::caption

Partner practice

:::

**Teaching purpose**  Teams need the same instructions and map reference. A Data Package groups operational content; a GRG is a gridded reference graphic with labels or cells you can name together.

**Prepare and set up**  Have supported files and a reference check card ready before class. Confirm successful transfer/import/display on the chosen build. Prepare separate practice sets or another receiver for role reversal; cached files or an already imported grid cannot prove a new transfer.

:::step

#### 2.4.1 Transfer and open the briefing package

Supply an operational package, not an identity/preferences provisioning package. Watch the transfer and ATAK import as separate checks.

:::result

**Observe**  The receiver can use the specified package item and identify the correct revision.

:::

:::

:::step

#### 2.4.2 Display the GRG

Use a GRG format verified in the course ATAK build. Separate missing download, failed import, hidden overlay and incorrect placement.

:::result

**Observe**  The grid appears at its intended location with readable labels.

:::

:::

:::step

#### 2.4.3 Use one common reference

Prepare a reference card with exact filenames/revisions, an internal package item, a grid cell and two known features. Use fresh sets when reversing roles.

:::result

**Observe**  Both partners describe the same place using the same revision and usable content.

:::

:::

**Reset or recover**  Restore the class profile. Do not require these exact practice files for a later scenario. If reusing a format later, prepare a genuinely new scenario revision after the receiving device is isolated.

**Debrief prompt**  What is the difference between receiving the file, importing it and using its contents?

<!-- page: 2-5-know-what-hiding-and-deleting-will-change | training -->

:::kicker

CONTENT PRACTICE  /  INSTRUCTOR GUIDE

:::

## 2.5 Know what hiding and deleting will change

:::outcome

**LEARNING OUTCOME**

Distinguish local visibility, synchronized visibility and shared deletion.

:::

:::caption

Partner practice on disposable items

:::

**Teaching purpose**  A cluttered map may need hiding; an incorrect shared item may need removal. Those actions have different effects on teammates.

**Prepare and set up**  Rehearse visibility, deletion and any immediate Restore action on the target build. Keep the controls exercise bounded: the point is user consequences, not a tour of every lifecycle setting.

:::step

#### 2.5.1 Hide a marker locally

Ensure one item is created and shared, rather than two separately created markers with the same name.

:::result

**Observe**  The change remains local in this setup; the partner can still show the marker.

:::

:::

:::step

#### 2.5.2 Share a visibility change

Demonstrate the exact hide/show controls. Do not assume a partner has identical settings because your switch changed.

:::result

**Observe**  The supported visibility changes reach the partner.

:::

:::

:::step

#### 2.5.3 Delete a disposable shared marker

State the consequence before deletion. Use disposable material and preserve the prior successful receipt as evidence.

:::result

**Observe**  The shared deletion propagates despite Auto Sync being off.

:::

:::

:::step

#### 2.5.4 Inspect recovery and reset

Rehearse any immediate Restore behavior. If it is unavailable, record that observation and continue; Show All is not undelete.

:::result

**Observe**  The learner distinguishes viewing a removed record from restoring it.

:::

:::

**Reset or recover**  Return every station to the baseline values. Make a fresh point exchange if necessary. Before module 3, explain that scenario roles are temporary and each scenario begins with a new setup.

**Debrief prompt**  Why should Auto Sync off never be treated as protection against shared deletion?

<!-- page: fresh-content-setup-for-3-1 | training -->

:::kicker

SCENARIO PREPARATION  /  INSTRUCTOR GUIDE

:::

## Fresh content setup for 3.1

### Purpose

Make this an independent scenario after everyone has completed the basics. Assign real devices now and create a fresh round. Earlier practice items or a changed display name cannot establish that a receiver lacked the content.

<!-- table-widths: 21.43 20.0 58.57 -->

| Temporary role | Actual callsign | Starting state |
| --- | --- | --- |
| Original sender | \_\_\_\_\_\_\_\_\_\_\_\_ | Creates the new briefing and photo |
| Available teammate | \_\_\_\_\_\_\_\_\_\_\_\_ | Receives and opens the full content |
| Joining device | \_\_\_\_\_\_\_\_\_\_\_\_ | Disconnected before content creation |

:::caption

Order: isolate the joining device → seed the available teammate → disconnect the original sender → allow the join.

:::

Keep the existing class identity. While the joining device is isolated, set Auto Sync off. Reconnect its prepared transport without importing a profile that switches Auto Sync back on.

### Complete the scenario card

Fresh round \_\_\_\_  Exact point name \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Coordinates \_\_\_\_  Briefing or item detail \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Photo name \_\_\_\_  Visual feature to read back \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Allowed connection/profile \_\_\_\_  Observation interval \_\_\_\_\_\_\_\_\_\_\_\_\_

### Before content creation

Disconnect the joining device before creating any scenario content. Keep other peers, server/cloud paths and native ATAK sharing from supplying it. Create the fresh briefing point and new small photo. Share them with the available teammate, then open the full image there.

### Before the receiving contact

Disconnect the original sender on every relevant path before the joining device contacts the available teammate. Keep that sender absent throughout the check, with unrelated relays isolated. A renamed earlier image or cached content does not prove late receipt.

### Restart and handover

If the receiving device saw content too early, correct the isolation and begin another fresh round. For another learner turn, isolate that learner’s device before creating its scenario content. Restore the baseline after the check.

<!-- page: 3-work-through-changing-connections | training -->

:::kicker

SCENARIOS  /  INSTRUCTOR GUIDE

:::

# 3 Work through changing connections

## 3.1 Catch up when you join the team late

:::outcome

**LEARNING OUTCOME**

Receive a fresh briefing and photo from a teammate while the original sender is absent.

:::

:::caption

Scenario with a designated joining operator

:::

**Teaching purpose**  A teammate arrives after the briefing. Another teammate still holds the information, so the original sender should not have to return and send it again.

**Prepare and set up**  Use the scenario setup card immediately before this activity. While the joining device is disconnected, create a new briefing point and new small photo, deliver them to the available teammate, and open the full image there. Disconnect the original sender on every relevant route. Record the exact names, location, briefing detail and photo feature for the receiving check.

:::step

#### 3.1.1 Join the available teammate

Complete the seed/reset checklist before inviting the joining operator to connect. Point to the real device for each functional role; no persistent callsign cast is required.

:::result

**Observe**  The joining device contacts a peer that holds the scenario content.

:::

:::

:::step

#### 3.1.2 Open the retained briefing and photo

Watch the available teammate supply retained information. If the joining device already held either test item or file, restart with genuinely new content.

:::result

**Observe**  The joining device uses the current content while the original sender remains absent.

:::

:::

:::step

#### 3.1.3 Explain where it came from

Tie the result to the first same-LAN exercise: the difference now is arrival after creation and an unavailable original sender, not merely a connected indicator.

:::result

**Observe**  The learner connects the observed catch-up to retained peer content and recognizes its limits.

:::

:::

**Reset or recover**  After success, reconnect the class and restore Auto Sync on. For another joining operator, isolate that device before creating a new scenario round. Never infer a clean late-join test from a familiar practice item with a changed name.

**Debrief prompt**  Why was the available teammate enough, even though the original sender had left?

<!-- page: fresh-content-setup-for-3-2 | training -->

:::kicker

SCENARIO PREPARATION  /  INSTRUCTOR GUIDE

:::

## Fresh content setup for 3.2

### Purpose

Make this an independent scenario after everyone has completed the basics. Assign real devices now and create a fresh round. Earlier practice items or a changed display name cannot establish that a receiver lacked the content.

<!-- table-widths: 21.43 20.0 58.57 -->

| Temporary role | Actual callsign | Starting state |
| --- | --- | --- |
| Source | \_\_\_\_\_\_\_\_\_\_\_\_ | Creates the new item and photo |
| Carrier | \_\_\_\_\_\_\_\_\_\_\_\_ | Receives the full file from source |
| Destination | \_\_\_\_\_\_\_\_\_\_\_\_ | Isolated until the second contact |

### Complete the scenario card

Fresh round \_\_\_\_  Exact point name \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Coordinates \_\_\_\_  Briefing or item detail \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Photo name \_\_\_\_  Visual feature to read back \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Allowed connection/profile \_\_\_\_  Observation interval \_\_\_\_\_\_\_\_\_\_\_\_\_

### Before content creation

Isolate the destination before creating any scenario content. Keep other peers, server/cloud paths and native ATAK sharing from supplying it. Create the fresh item and new small photo at the source. Share them with the carrier, then open the full image on the carrier.

### Before the receiving contact

End source-to-carrier contact before carrier-to-destination contact. Keep the source unavailable and unrelated relays isolated throughout the destination check. A renamed earlier image or cached content does not prove carriage between separate contacts.

### Restart and handover

If the receiving device saw content too early, correct the isolation and begin another fresh round. For another learner turn, isolate that learner’s device before creating its scenario content. Restore the baseline after the check.

<!-- page: 3-2-get-information-to-a-team-you-cannot-reach-directly | training -->

:::kicker

SCENARIOS  /  INSTRUCTOR GUIDE

:::

## 3.2 Get information to a team you cannot reach directly

:::outcome

**LEARNING OUTCOME**

Use a carrier to deliver a new item and full photo through two separate contacts.

:::

:::caption

Guided scenario with learner receiver checks

:::

**Teaching purpose**  Two teams never have a connection at the same time. A device can retain information after one contact and make it available at a later contact.

**Prepare and set up**  Run the independent carrier setup card. Use three stations and fresh content, with the other stations unable to relay it. Begin with Auto Sync on and the rehearsed file limits. The carrier may move physically or the class may simulate separation by controlling contacts.

:::step

#### 3.2.1 Load the carrier completely

Create the source content after isolating the destination. Confirm a full local file on the carrier; a preview or listing cannot prove file carriage.

:::result

**Observe**  The carrier holds the item and actual file before leaving the source.

:::

:::

:::step

#### 3.2.2 Make the second contact

Use movement or controlled profiles. Prevent other class peers, cloud/server paths and native ATAK sharing from bypassing the intended sequence.

:::result

**Observe**  There is no simultaneous source-to-destination path during the handoff.

:::

:::

:::step

#### 3.2.3 Use the content at the destination

If content arrived before the second contact, the isolation check failed. Correct the routes and start a fresh round rather than calling it successful ferrying.

:::result

**Observe**  The destination uses the information without the source returning.

:::

:::

**Reset or recover**  Restore all demonstration stations to baseline. A stationary handoff device can illustrate the same two-contact principle, but a second full demonstration is optional. Keep this distinct from the simultaneously connected arrangement in 3.3.

**Debrief prompt**  What must be on the carrier before it leaves, and what makes this different from a live connection?


<!-- page: transport-choices | training -->

:::kicker

CORE TRANSPORT PRACTICE  /  INSTRUCTOR GUIDE

:::

## Understand the connection choices

**Teaching purpose**  Transport choice and experimentation are part of the core Edge Sync class. Use ATAK phones to teach them whether or not Windows or a server is present. Introduce this reference when learners need to explain the links they are using; networking expertise is not an entry requirement.

<!-- table-widths: 22 39 39 -->

| Connection | Plain-language explanation | Useful classroom check |
| --- | --- | --- |
| LAN | Peers share a reachable IP network, such as an access-point Wi-Fi network. Ethernet can serve the same LAN. | Check actual association, peer communication and discovery. An access point is not itself a Ditto peer. |
| BLE | Nearby compatible phones can exchange supported data over Bluetooth Low Energy. | Check permissions and actual link type. Start with small points rather than judging the link by a large file. |
| P2P Wi-Fi | Supported phones can form a direct Wi-Fi peer path without using the class access point as that link. | Rehearse the exact Android models and simultaneous LAN connection. A setting being on is not proof of a link. |
| Ditto TCP | One endpoint connects to a known Ditto listener over a reachable IP path. | Use the issued address/port and permitted network path. This is separate from ordinary TAK Server streaming. |

### Teach the distinction that matters

Identity determines who can synchronize; the transport supplies a path; content settings determine which eligible information is shared. Auto Sync off is not a disconnection. Internet access is not a transport profile or proof that a remote peer is reachable. Discovery on one LAN does not imply discovery across the internet.

### Start controlled, then open the problem

Use the prepared LAN/BLE arrangement in 3.3 to establish a result learners can explain. Then invite P2P Wi-Fi, another connector, two local groups or a separate-contact variation. LAN and BLE are the initial teaching reference; P2P concurrency and additional arrangements require equipment rehearsal. No Windows station or server is needed for this exploration.

**Observe**  Learners can point to the real endpoints, name the connection between them and distinguish an enabled option from an observed peer link. Use the existing participation record for who changed a setting and who verified receipt.


<!-- page: connection-setup-for-3-3 | training -->

:::kicker

SCENARIO PREPARATION  /  INSTRUCTOR GUIDE

:::

## Connection setup for 3.3

### Purpose

Prepare one controlled LAN-to-BLE path so the class can see which connection permits delivery. Roles end with this activity; assign actual devices below. The learner instructions remain in 3.3.

:::small 97

![Mixed connection setup. All three devices use compatible issued identities. Only the connector uses both LAN and BLE.](assets/training-class-mixed.png)

:::

:::caption

Mixed connection setup. All three devices use compatible issued identities. Only the connector uses both LAN and BLE.

:::

<!-- table-widths: 25.0 25.0 25.0 25.0 -->

| Setting or role | LAN side | Connector | BLE side |
| --- | --- | --- | --- |
| Actual callsign | \_\_\_\_\_\_\_\_\_\_\_\_ | \_\_\_\_\_\_\_\_\_\_\_\_ | \_\_\_\_\_\_\_\_\_\_\_\_ |
| Enable All | Off | Off | Off |
| LAN and mDNS | On | On | Off |
| Bluetooth BLE | Off | On | On |
| Other Ditto routes | Off | Off | Off |
| Auto Sync | On | On | On |

### Exclude alternate delivery paths

Disable PTP/P2P Wi-Fi, Big Peer, TCP and other nonclass routes on these devices as applicable. Disable native ATAK multicast/network outputs and server connections that could deliver the same test points. Prevent other class devices from bridging to the BLE side. Confirm Android BLE permissions and actual Presence link types, rather than relying only on switches.

### Rehearse the interruption

Disable only the connector’s BLE transport, keeping its LAN side active. Create the fresh WAIT point after interruption. Verify absence on the BLE side during the recorded observation interval; restore BLE and verify receipt without editing or resending. If WAIT arrives early, locate the unintended route and start a new round. Restore the LAN baseline after the exploration and 3.4.

<!-- page: 3-3-share-across-different-connections | training -->

:::kicker

SCENARIOS  /  INSTRUCTOR GUIDE

:::

## 3.3 Share across different connections

:::outcome

**LEARNING OUTCOME**

Verify a mixed LAN and BLE path and catch-up after one link is restored.

:::

:::caption

Guided scenario with learner receiver checks

:::

**Teaching purpose**  One group uses the local network and another uses Bluetooth Low Energy (BLE). A connector device using both methods can exchange supported Ditto data between them.

**Prepare and set up**  Prepare the dedicated mixed-profile setup card, verify Android BLE permissions and rehearse link interruption. Use the instructor device as connector if helpful. Keep the first run controlled, then use the core exploration pages for learner variations on the rehearsed equipment.

:::step

#### 3.3.1 Trace the intended path

Apply the mixed-profile setup card first. Point to actual peers and actual link types, not only enabled switches.

:::result

**Observe**  The learner can explain the intended path without needing to configure the network themselves.

:::

:::

:::step

#### 3.3.2 Check both directions

Use small markers to keep file-transfer time out of this test. Ensure all senders have Auto Sync on.

:::result

**Observe**  Fresh supported data crosses the prepared arrangement in both directions.

:::

:::

:::step

#### 3.3.3 Observe an interrupted path

Create WAIT only after the link is down. If it appears early, find the alternative route before drawing a conclusion.

:::result

**Observe**  WAIT does not arrive while the intended path is broken.

:::

:::

:::step

#### 3.3.4 Restore contact without resending

Explain the operational result in plain language, then distinguish a restored live path from the two separate contacts in 3.2.

:::result

**Observe**  WAIT arrives after contact returns.

:::

:::

**Reset or recover**  After the controlled check, use the following core exploration pages, then discuss results in 3.4. Restore the LAN baseline on all stations and confirm a fresh item before module 4. Keep observation timing and alternate-route checks in the instructor record.

**Debrief prompt**  Which connection change made WAIT available, and how is this different from carrying a file between separate contacts?


<!-- page: core-two-local-groups | training -->

:::kicker

CORE TRANSPORT EXPLORATION  /  INSTRUCTOR GUIDE

:::

## Try two local groups

![Candidate core ATAK topology: an ATAK source and ATAK A use access point A. ATAK B and the destination team use access point B. A tested BLE link between ATAK A and B connects the two local teams. No uplink connects the access points.](assets/training-two-lans.svg)

**Prepare**  This is a choice for the core exploration, not a required extra network for every class. Use two distinct LANs with no separate wired, routed or wireless uplink between them for the controlled test. Keep compatible issued identities. Permit local client communication and the discovery traffic in the prepared profile; guest/client isolation can prevent exchange. Check actual phone association and addresses, not only Wi-Fi names.

**Challenge**  Get a fresh point from the ATAK source to the far team, receive a different point back and verify an edit. Begin with LAN plus BLE on the two connector phones. Ask learners which connection they think permits exchange and what would happen if it disappeared. Interrupt the chosen link, create a new item afterwards, check absence during the rehearsed interval and restore contact without resending.

**Variations**  Try a different connector, an additional phone path, or P2P Wi-Fi between the connectors. Rehearse concurrent LAN/P2P support on the exact devices. If a phone leaves its access point, redraw the arrangement. Use 3.2 to compare a separate-contact handoff with this live path; do not repeat its whole procedure here.

**Interpret and recover**  Control native TAK/server, cloud and other relay routes when proving a specific path. If learners enable multiple paths, record delivery without claiming which one carried it. This demonstrates supported Ditto content exchange, not general IP routing between LANs. Restore the class profile before the next controlled scenario.



<!-- page: core-design-a-connection | training -->

:::kicker

CORE TRANSPORT EXPLORATION  /  INSTRUCTOR GUIDE

:::

## Let learners design an arrangement

**Set the task**  Ask a small group to choose a useful problem: reach another team, keep exchange working after one phone leaves, or deliver through separate contacts. They sketch the actual devices and proposed links, predict a result, then try it with the available ATAK kit. Offer the two-LAN diagram as one option; one access point and phone links are enough to explore other ideas.

### Keep the investigation small

| Before testing | During testing | After testing |
| --- | --- | --- |
| Name the sender, receiver, compatible group and fresh item. Choose one connection to change and predict the effect. | Make that change, inspect actual peers and check the receiver. Use small points first; record the agreed observation interval. | Compare prediction with result. Identify alternate paths or unknowns, then restore the assigned profile. |

**Make room for play**  Let learners try a connection they proposed, change their minds and compare two approaches. Help with permissions and prepared settings. They do not need to author preference files, configure routers or administer a server. If an idea exceeds the tested kit, record it as a follow-up rather than inventing support.

**Keep evidence useful**  Ask a learner to show a fresh received item and explain one link or retained copy that mattered. A failed hypothesis can still teach something if the group accurately describes the topology and observation. Do not attribute delivery to BLE or P2P solely because both were enabled. For a negative result, check the whole path before blaming a transport.

**Rotate and debrief**  Give each learner a turn changing a permitted connection or acting as receiver-verifier. Use the workbook sketch and result fields; no extra formal assessment is needed. Bring the class back to 3.4 to compare what they observed. Account for exploration in the rounded course allowance and rehearsal; do not treat optional product appendices as its only home.


<!-- page: 3-4-explain-what-ditto-contributed | training -->

:::kicker

SCENARIOS  /  INSTRUCTOR GUIDE

:::

## 3.4 Explain what Ditto contributed

:::outcome

**LEARNING OUTCOME**

Connect the observed results to a suitable starting arrangement and its limits.

:::

:::caption

Class discussion

:::

**Teaching purpose**  A useful explanation starts with the problem solved. You do not need database or networking terminology to describe the class results.

**Prepare and set up**  Keep this discussion short and refer to the class diagrams. Ask less technical learners to explain a result using “who had the information” and “who could contact whom” before introducing transport terminology.

:::step

#### 3.4.1 Compare the observed results

ATAK multicast sends to a group of receivers on a suitably configured network; TAK Server is another configured sharing arrangement. Do not claim neither can deliver or retain information.

:::result

**Observe**  The learner can choose a sensible starting arrangement and explain the additional behavior demonstrated by the scenarios.

:::

:::

:::step

#### 3.4.2 Choose an option and name a dependency

Explain LAN may include Wi-Fi, Ethernet or an IP radio network. Invite learners to sketch a variation, predict a result and name its dependency. Optional Windows peers and server bridges need prepared components; use observed results when they took part, and identify untried ideas as proposals.

:::result

**Observe**  The learner’s explanation ties a benefit to evidence and configuration.

:::

:::

**Reset or recover**  Restore and verify the baseline before changing identity assignments. Leave advanced radio setup, TCP, MDM, license renewal and server administration to their separate procedures.

**Debrief prompt**  Which result would you show someone who thinks this was only ordinary sharing on the same Wi-Fi?

<!-- page: controlled-setup-for-4-1 | training -->

:::kicker

RESET PREPARATION  /  INSTRUCTOR GUIDE

:::

## Controlled setup for 4.1

### Purpose

Give every learner a complete logout/Remove and same-QR reactivation turn, then show why an uncleared compatible peer can supply content again. Keep the instructor’s device unchanged in the core run. Let learners predict and observe before explaining the return.

<!-- table-widths: 25.71 74.29 -->

| Role or check | Record before starting |
| --- | --- |
| Retained instructor peer | Callsign \_\_\_\_  Same compatible group \_\_\_\_ |
| Fresh RESET evidence | Point name \_\_\_\_  Photo name \_\_\_\_  Visual feature \_\_\_\_ |
| Resetting stations | Callsigns \_\_\_\_  Same issued QR available \_\_\_\_ |
| Controlled paths | Peer isolation method \_\_\_\_  Authentication access \_\_\_\_ |
| Rehearsed observations | Before contact \_\_\_\_  After contact \_\_\_\_  Interval \_\_\_\_ |

### Before logout

Use harmless training content. Give each station the fresh point and full photo and verify them. Keep the items within the tested history, retention and file limits. Isolate resetting stations from each other and the retained peer before Remove. Exclude server/cloud, native ATAK and other routes. Keep the instructor copy and full file intact; do not delete the shared marker to simulate local removal.

### During reactivation and contact

Check Remove and ATAK closure station by station. Reuse each station’s same issued QR. If authentication needs internet, use the rehearsed path without reaching retained peers early. Inspect the item before contact, then restore the class baseline and observe receipt without edit/resend. An item present before contact requires investigation. Record full-file availability separately from marker receipt.

### Optional comparisons after the core result

If a learner skipped logout or selected Keep, record that state and compare it openly; then repeat the required turn. A second all-cleared run needs every possible holder/path controlled, so omit it unless rehearsed. A new QR is only a different-group comparison when its issued configuration actually selects a different sync group; use optional 4.3 for reassignment. Neither local Remove nor an empty map is proof of device sanitization or network-wide erasure.

<!-- page: 4-reset-devices-and-get-help | training -->

:::kicker

RESET AND HANDOVER  /  INSTRUCTOR GUIDE

:::

# 4 Reset devices and get help

## 4.1 Log out and rejoin the same group

:::outcome

**LEARNING OUTCOME**

Complete logout with local content removal, scan the same issued QR and explain what returns after contact.

:::

:::caption

Practice at every station

:::

**Teaching purpose**  You need to know how to leave and reactivate Ditto. Removing content from one device does not remove the copies held by other peers; rejoining can bring eligible content back.

**Prepare and set up**  Complete the dedicated reset setup card. Retain one instructor peer; isolate resetting stations and alternate paths. Rehearse removal, same-QR activation and before/after observations on the delivery build. Reserve separate authentication access where needed. This is local reset and rejoin, not identity reassignment or device sanitization.

:::step

#### 4.1.1 Record the item and predict the result

Create a fresh small RESET point/photo within the verified history and file limits. Confirm every resetting station has both. Announce that the instructor’s device stays unchanged; capture predictions before explaining the outcome.

:::result

**Observe**  You have an exact item to compare and a prediction to revisit.

:::

:::

:::step

#### 4.1.2 Disconnect and complete logout

Check isolation before logout. Demonstrate the Remove button, the local-content choice the class is practicing; do not substitute a map-item Delete or a network-wide removal command. Have every learner operate this sequence during rotations.

:::result

**Observe**  Logout completes with the local removal option selected.

:::

:::

:::step

#### 4.1.3 Scan the same issued QR

Use the rehearsed reactivation path, including separate authentication access if required. Prevent that access from reaching class peers. Check the baseline without enabling peer contact early. Stop and investigate if RESET is already present; do not count it as evidence of reacquisition.

:::result

**Observe**  The same issued identity is active; you have recorded the item’s state before reconnection.

:::

:::

:::caption

Continue with 4.1.4 on the next page. Keep peer connections isolated until the instructor’s cue.

:::

<!-- page: reconnect-and-explain-the-result | training -->

:::kicker

4.1 CONTINUED  /  INSTRUCTOR GUIDE

:::

## Reconnect and explain the result

:::step

#### 4.1.4 Reconnect and observe what returns

Keep the retained peer and its full file available. Watch before intervening. Compare the before/after record; separate marker receipt from full-file availability. If content does not return, preserve the result and inspect membership, history, filters, visibility and file availability.

:::result

**Observe**  Eligible retained content becomes available again after peer contact, including a usable photo when its file is obtained.

:::

:::

:::step

#### 4.1.5 Explain the result

Debrief the deliberately retained instructor device first. If someone skipped logout or selected Keep, verify and record that starting state rather than treating their old display as a completed reset. Repeat the core procedure for that learner. A newly generated QR alone is not proof of a different sync group.

:::result

**Observe**  The learner distinguishes local removal, peer-held copies and rejoining the same group.

:::

:::

**Reset or recover**  Return each station to the baseline and confirm a fresh two-way point exchange. Keep the retained peer until all learner turns are complete. Record actual removal, reactivation and receiver checks; observation alone does not complete the operating turn.

**Debrief prompt**  Why can information return after Remove, and what would an uncleared peer change about a plan to start with an empty group?

<!-- page: 4-2-find-out-why-the-photo-will-not-open | training -->

:::kicker

RESET AND HANDOVER  /  INSTRUCTOR GUIDE

:::

## 4.2 Find out why the photo will not open

:::outcome

**LEARNING OUTCOME**

Use one concrete symptom to make a focused check and give the instructor a useful report.

:::

:::caption

Partner troubleshooting practice

:::

**Teaching purpose**  A marker on the map does not prove its full photo is on this device. Separating those observations helps you ask for the right help.

**Prepare and set up**  Prepare one receiver with marker/attachment metadata but no full file, and one isolated holder with the complete image. Record exact names and an image feature. Rehearse the selected build’s file controls. If the symptom cannot be staged reliably, show a prepared example and identify it as a demonstration.

:::step

#### 4.2.1 Describe exactly what works

Prepare this symptom on the delivery build using a fresh small image and rehearsed download settings. Verify the receiver lacks the full file, then disconnect the only file holder and exclude other copies. A thumbnail is not proof of the full file.

:::result

**Observe**  The learner can say “I received the marker and photo listing, but the full photo is not stored here.”

:::

:::

:::step

#### 4.2.2 Check the missing dependency

Ask what must be available before changing settings. Reconnect the prepared holder only after the learner describes the symptom. If the full file is already local, prepare another example; do not manufacture failure by deleting a shared marker.

:::result

**Observe**  The learner can connect full-file availability with contact to a peer that holds the file.

:::

:::

:::step

#### 4.2.3 Give a useful help report

Have learners report to their partner or instructor; no external support submission is required. Ask how the report would differ if no peer or marker appeared. Add versions, device details and logs only when needed through the support procedure.

:::result

**Observe**  The learner’s report identifies what succeeded, what failed, the relevant contact and the result of one check.

:::

:::

**Reset or recover**  Restore the class connection and normal file settings. Confirm the image opens. Preserve any unresolved result for support. Reference checklist: activity, time, callsigns, item names, expected/observed result, error text, connection, and requested versions/device details. Keep identity QR/PDL material out of reports.

**Debrief prompt**  What would you tell the instructor differently if the photo was already stored locally but still would not open?

<!-- page: 4-3-reassign-a-training-device | training -->

:::kicker

RESET AND HANDOVER  /  INSTRUCTOR GUIDE

:::

## 4.3 Reassign a training device

:::outcome

**LEARNING OUTCOME**

Apply an issued replacement identity and prove the intended assignment with new content.

:::

:::caption

Optional supervised extension

:::

**Teaching purpose**  A device may move to a new assignment. Changing its callsign, replacing its identity, renewing a license and removing its local content are different operations.

**Prepare and set up**  Prepare issued replacement identities and their known compatibility, the Keep/Remove decision, the approved content-disposition procedure and final device assignment. License renewal is a different workflow and is not taught in this turn.

:::step

#### 4.3.1 Confirm the intended assignment

Use a nonoperational training device and a written plan. Decide whether this is replacement within a group or movement to a different group; prepare suitable positive/negative peers.

:::result

**Observe**  The operator knows the destination assignment and approved treatment of local content.

:::

:::

:::step

#### 4.3.2 Log out and apply the replacement

Use the controlled reprovisioning procedure. Recheck effective preferences after activation; a callsign or identity filename is not proof of group compatibility.

:::result

**Observe**  The intended identity is active and the effective settings match the new assignment.

:::

:::

:::step

#### 4.3.3 Verify with a fresh item

For a group change, isolate unintended paths and use fresh old/new sentinels. For same-group replacement, verify continuity without claiming old-group separation.

:::result

**Observe**  Fresh receipt matches the intended assignment.

:::

:::

**Reset or recover**  Return the device to its approved final identity/profile, or label its remaining training assignment clearly. Record the operator and fresh receipt; do not count observers as having completed reprovisioning.

**Debrief prompt**  Why does seeing an old marker after reprovisioning tell you little about the current assignment?

<!-- page: 4-4-close-the-class-and-hand-over-the-device | training -->

:::kicker

RESET AND HANDOVER  /  INSTRUCTOR GUIDE

:::

## 4.4 Close the class and hand over the device

:::outcome

**LEARNING OUTCOME**

Explain an observed benefit and leave a clear device assignment and follow-up record.

:::

:::caption

Partner debrief and handover

:::

**Teaching purpose**  The class ends with the work already performed. Use real receiver results to describe what you learned and identify anything that still needs practice.

**Prepare and set up**  Reserve time for practical handover, not only discussion. Supply the offline references and a destination for unfinished practice or support follow-up. Do not promise that a partially observed workflow was mastered.

:::step

#### 4.4.1 Review what you actually did

Use the participation record and existing evidence. Ask for one concrete result rather than a feature list.

:::result

**Observe**  The instructor can identify completed practice and remaining rotations without repeating the whole course as another test.

:::

:::

:::step

#### 4.4.2 Explain one field use

Return to the learner’s own words. Correct claims that all data always arrives or every server/radio/client automatically gains the same behavior.

:::result

**Observe**  The learner’s explanation connects the field problem, observed behavior and condition for success.

:::

:::

:::step

#### 4.4.3 Complete the handover

Verify final identity, profile and content disposition station by station, including any optional computers, connectors and server connections. Follow each platform’s approved handover procedure; ATAK logout/Remove is not a universal reset. Collect feedback about confusing setup, labels, roles and timing for the next revision.

:::result

**Observe**  The next user knows the device assignment, useful references and any remaining issue.

:::

:::

**Reset or recover**  Complete the device and participation records. Separate authoring/build rehearsal issues from learner support issues. Keep the final disposition explicit for each device.

**Debrief prompt**  What could you now show a teammate, and which workflow would you like another operating turn on?

<!-- page: source-and-delivery-notes | training -->

:::kicker

REFERENCE AND REVIEW  /  INSTRUCTOR GUIDE

:::

## Source and delivery notes

### Use the maintained references

Use the ATAK Edge Sync v1 User Guide (Review Draft 18): sections 1, 2, 3 and the installation/settings appendix. The workbook dashboard image remains a locator from Combined Guides Review Draft 14; compare it with the delivery build. Supply current product User Guides and the WinTAK or TAK Server Installation and Configuration Guide when those products are used. Keep these references available offline. Use Settings → Support Preferences → User Guide for the in-product reference when available.

### Validate the chosen build

This is a teaching draft. Complete the rehearsal record before delivery. Menu paths and examples follow the supplied reference, with release-sensitive checks in the activity cues. Correct discrepancies in the instructor and learner documents together. Named files, profiles, identities, support contacts and scenario answers must come from the verified course kit; blanks are delivery preparation, not learner configuration design.

### Scope and coverage

Course scope FDE-427; class/equipment FDE-428; instructor FDE-429; learner FDE-430. FDE-426 supplies wider context. Draft 05 adds a short opening, same-QR reset/rejoin and a concrete missing-photo check to the foundations and scenarios sequence. Coverage retains Auto Sync enabled/disabled, shared edits, Quick Pics, ordinary attachments, Data Packages, GRGs, visibility/deletion, late joining, data ferrying, mixed LAN/BLE, local removal and same-QR rejoin, optional reprovisioning and support.

### Keep advanced work bounded

Individual chat, Video Alias, full settings inventories, preference authoring, TCP setup, license renewal, MDM and server/radio administration are separate work. Discuss their relevance only as needed. Use established logging/support procedures for detailed diagnostics. No issue status or release approval is changed by this draft.

### Review the learning experience

Collect actual timings, unresolved receiver checks and operating rotations. Ask whether learners could state each activity’s purpose and starting state without reconstructing earlier events. Working format 04 retains the agreed Arial layout, shared hierarchy, purpose/start orientation and instructor setup cards. Draft 08 retains format 04 and the 56 paired ATAK action IDs/titles. Core transport references, topology choices and learner exploration now sit in module 3; WinTAK is an optional LAN workstation appendix, with ATAK phones providing the links to off-LAN teammates. Prior drafts and their conversion records remain historical. Appendix B is a planning template pending focused TAK Server development.


<!-- page: appendix-wintak | training -->

:::kicker

OPTIONAL APPENDIX A  /  INSTRUCTOR GUIDE

:::

# WinTAK workstation participation

### A.1 Join the local ATAK team

![WinTAK and local ATAK peers use an access-point LAN. An ATAK connector uses LAN plus BLE to reach ATAK phones outside the LAN; supported P2P Wi-Fi is another phone-link option. No internet or TAK Server path is required for this synchronization arrangement.](assets/optional-wintak-workstation.svg)

**Role**  WinTAK shares a Wi-Fi or Ethernet LAN with some ATAK devices. Other ATAK devices remain off that LAN and reach the local group through their available phone transports. Use the workstation in this mixed team when it suits the class; no fixed insertion point, internet connection or TAK Server plugin is required for this synchronization path.

**Prepare Windows**  Follow the WinTAK Installation and Configuration Guide for the approved package, runtimes and versions. Supply the issued PDL file: WinTAK cannot scan the ATAK identity QR. Import it, restart WinTAK and complete browser sign-in/mesh selection if the issued identity requires them. Arrange any required authentication access separately; it is not the content-delivery path shown above. Check compatible identities and effective content settings.

**Prepare the LAN**  Put WinTAK and the selected local phones on the access point's network. Permit local client communication and the discovery traffic in the prepared profile; avoid guest isolation and apply approved Windows firewall rules. Confirm the local WinTAK/ATAK peer connection before involving the wider group.

**Include the other phones**  Keep the remote phone group off this LAN. Use an ATAK connector with LAN plus BLE as the illustrated starting arrangement. The other phones can use their supported BLE/P2P Wi-Fi links. Use the core transport practice for connection choices and experimentation; check actual peers and links rather than assuming that enabled transports carried the information. Rehearse the selected combination on the class equipment without requiring a maintained phone compatibility list.

**Bound the example**  WinTAK uses LAN here; the ATAK phones supply the other links. This demonstrates supported Ditto content exchange, not general IP routing. Windows participation does not depend on TAK Server. Remote VPN/server arrangements belong to later, separately prepared training.

<!-- page: appendix-wintak-internet-server | training -->

:::kicker

APPENDIX A CONTINUED  /  INSTRUCTOR GUIDE

:::

## A.2 Work with the wider phone team

**Give the workstation a team role**  Have a phone outside the LAN create a fresh field observation at the assigned training location. The Windows operator reads back its name, position and detail, makes the assigned update and sends an acknowledgment. The originating ATAK operator confirms the updated result. Point to the local phone or phones that make the wider team reachable; do not reduce the activity to exchange between two stations already on the same LAN.

**Check the content**  Use markers and updates first. Add supported chat and a small eligible file through the WinTAK controls demonstrated for the release, and open the complete file on the receiving device. A peer indicator, filename or thumbnail is insufficient. Keep the receiver's role clear: these endpoints are Ditto peers, not standard TAK Server clients.

**Build on core exploration**  Learners can change the phone-side arrangement using the core course's predict/try/observe routine while WinTAK keeps its ordinary LAN connection. A different connector, another receiver or separate-contact delivery can extend the task. Keep controlled path checks separate from open exploration with multiple possible routes; use fresh content for each round.

**Share the computers**  Rotate Windows operator, local ATAK connector and off-LAN receiver roles to fit the equipment available. Phones remain active participants while others operate Windows. Record who operated and who observed; no fixed computer count or extra formal assessment is required.

**Validate and hand over**  The Windows/ATAK release walkthrough and screenshots remain pending. Rehearse the selected links, content types, UI paths and recovery. Do not infer Quick Pic, attachment, Data Package/GRG or visibility/delete parity from generic file exchange. Use an approved Windows handover procedure: the setup source marks logout Not Implemented, so ATAK's QR/Remove workflow does not apply automatically. Restore assigned profiles and account for all retained copies before later controlled scenarios.

<!-- page: appendix-tak-server | training -->

:::kicker

OPTIONAL APPENDIX B  /  INSTRUCTOR GUIDE

:::

# TAK Server in an ATAK classroom

**Development template**  This appendix establishes the teaching structure for focused TAK Server work. It is not yet a complete delivery activity. Expect broader coverage than the WinTAK appendix: server readiness, routing, permissions and client behavior need their own preparation and receiver checks. Keep ATAK as the operating core; do not create a second course or repeat server installation here.

### B.1 Proposed classroom arrangement

![Proposed topology: ATAK field peers contact an ATAK connector over BLE or P2P Wi-Fi. That phone uses Ditto TCP to the TAK Server plugin. A standard ATAK client uses its normal TAK Server connection.](assets/optional-tak-server.svg)

**Prepare through the product guide**  Assign a server administrator. Use the TAK Server Installation and Configuration Guide for supported versions, issued PDL, plugin service, persistent storage, startup checks, listener reachability, client certificates and TAK groups. The guide’s TCP 4000 is an example Ditto listener, separate from the normal TAK Server client connection. Use the actual approved endpoint.

**Keep roles distinct**  The connector is an ATAK Ditto peer with a compatible mesh identity. The standard ATAK client exercises the ordinary server path; disable Ditto there for the controlled bridge test. Disable the connector’s ordinary TAK Server connection so it cannot bypass the bridge. The server may be local or remote only if both required paths are reachable.

**Rehearse before extending**  First verify fresh markers and updates across the bridge in both directions, then add the proposed remote ATAK group. Verify that the chosen BLE/P2P link and Ditto TCP can coexist. Keep this a candidate diagram until the intended build, groups and content checks pass.

<!-- page: appendix-tak-server-development | training -->

:::kicker

APPENDIX B CONTINUED  /  INSTRUCTOR GUIDE

:::

## B.2 Develop the teaching coverage

Use the following as the authoring and rehearsal plan. These are areas to resolve, not finalized learner instructions. Expand this appendix as needed; there is no requirement to match Appendix A’s length.

<!-- table-widths: 27 73 -->

| Area | Prepare and establish before delivery |
| --- | --- |
| Baseline and ownership | Named administrator, approved server/plugin/client versions, known working normal server client and recovery plan. |
| Bridge boundaries | One intended v1 mesh; enabled directions for each content type; exact TAK groups and client permissions. Group mapping is not isolation within the Ditto mesh. |
| Receiver evidence | Fresh marker/update in each direction; then selected tracks, supported chat and files. Choose the exact conversations and file formats. |
| Mixed connections | Field phones reach the connector through tested BLE/P2P; connector reaches the plugin by Ditto TCP. Confirm and interrupt the intended link. |
| Exploration | Invite a different phone arrangement or separate-contact idea; define what a standard server client can actually receive before promising catch-up. |
| Handover and recovery | Restore client connections and group settings, account for server-held content, and preserve unresolved results for the administrator. |

### Important content differences to retain

The current setup guide says files bridged from Ditto are not automatically pushed to standard TAK Server clients; the receiver must manually download and open them. Verify server attachment fetching, group metadata and complete-file availability. Do not treat a listing as a usable file or presume the Ditto group conversation is the correct bridge-chat test.

The v1 configuration uses per-type tracks, map items, chat, alerts and files settings. CoT Event Sync and Mission Sync are outside this v1 path. Standard clients do not acquire all Ditto peer behaviors through the bridge. A Ditto peer indicator proves neither group routing nor end-to-end exchange.

### Next focused pass

Select representative classroom deployments, rehearse the group/direction and reconnect cases, develop matching learner challenges, and establish timings and diagrams from those results. Reference the individual product User Guide for operation and setup guide for administration. Release validation and human acceptance remain pending; assign a reviewer and record evidence before calling this appendix delivery-ready.
