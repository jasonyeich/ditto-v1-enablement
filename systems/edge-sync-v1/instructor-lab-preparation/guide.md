<!-- page: lab-overview | training -->

:::kicker
COURSE PREPARATION / INSTRUCTOR REFERENCE
:::

# Instructor lab preparation

Prepare the room, equipment and exercise kit before learners arrive. Use this checklist with the Instructor Guide's activity setup cards and the product User Guides. Installation and configuration procedures stay in those guides.

### Select the delivery scope

Plan for **10 learners**. The full minimum scope comprises three scenarios: ATAK peers exchange position, a marker and chat without TAK Server; WinTAK exchanges supported data with ATAK; and the TAK Server plugin bridges a Ditto peer with a standard TAK Server client.

An ATAK-only session can rehearse the core activities. It does not complete the WinTAK or server scenarios. Record which scenarios this delivery includes and allow extra time for equipment sharing and optional activities.

### Complete the class record

<!-- table-widths: 28 72 -->

| Item | Record before class |
| --- | --- |
| Delivery | Date __________ Instructor __________<br>Location __________ Learners __________ |
| Selected scenarios | ATAK __________ WinTAK __________<br>Server bridge __________ Extra activities __________ |
| Starting conditions | Learner installation/licensing tasks __________<br>Instructor preparation to complete __________ |
| Kit record | Version list and artifact inventory location __________<br>Instructor Guide preparation record location __________ |
| Roles and time | Station/rotation roster __________<br>Session length and recovery allowance __________ |

### Use the companion material

Use [[publication:atak-instructor-guide#0-prepare-an-operating-class|Instructor Guide: preparation 0]] for the baseline and teaching routine, and [[publication:atak-instructor-guide#record-the-build-and-course-kit|Instructor Guide: build and course-kit record]] for effective settings and rehearsal evidence. Keep one completed baseline record for the class.

This is a working checklist. Complete the selected scenario rehearsals and readiness checks before treating a kit as ready for delivery.

<!-- page: lab-equipment | training -->

:::kicker
MATERIALS / EQUIPMENT
:::

## Assemble the equipment

The ranges below are planning allowances for ten learners. Instructor devices are additional to learner quantities. Prepare Windows and server equipment for a delivery covering all three scenarios.

<!-- table-widths: 24 19 57 -->

| Item | Quantity | Planning guidance |
| --- | --- | --- |
| Learner Android devices | 4-10 | Compatible ATAK/plugin builds. Four devices support shared operation; ten permit individual turns. |
| Learner Windows computers | 2-10 | Compatible WinTAK/plugin builds. Assign WinTAK peer and standard TAK client roles for the selected exercises. |
| Instructor computer | 1 | Present materials and demonstrate the selected Windows tasks. |
| Instructor Android device | 1 | Demonstration, partner checks and the deliberately retained peer in reset activities. |
| Access points | 1-2 | One for the shared LAN. Bring a second only for a selected, rehearsed separate-network arrangement. |
| Linux server environment | 1 | Working TAK Server and matching Ditto plugin; dedicated host or VM. Reserve a separate standard TAK client for bridge verification. |

### Bring the supporting equipment

- Chargers, power supplies, sufficient outlets and power strips; spare cables and an Android device where available.
- Ethernet cables, adapters and a small switch if the selected arrangement needs them.
- A large display/projector and working connections for both computer and Android demonstrations.
- Station labels, unique callsigns, a whiteboard or flip chart and markers.
- Learner materials for ten participants, instructor references and the connection diagram, accessible offline.

### Assign operating turns

With shared devices, rotate operator, receiver-verifier and observer. Record each learner's operating turns against activity IDs. Distinguish a Windows operating turn from watching a demonstration. Confirm that every planned learner action has an assigned device and partner.

<!-- page: lab-offline-kit | training -->

:::kicker
MATERIALS / SOFTWARE AND TRAINING ARTIFACTS
:::

## Stage an offline course kit

Keep the files needed during class locally available. Record exact package versions, filenames and revisions in the kit inventory; include checksums where available. Open the kit from the class computer before relying on it.

<!-- table-widths: 30 70 -->

| Kit item | Verify before class |
| --- | --- |
| Software and prerequisites | Compatible host applications and plugin packages. Match the server JAR to TAK Server. Include the WPK and required Windows runtime installers for WinTAK tasks. |
| Identity and configuration | Issued training QR/PDL files, supported import fallbacks, baseline and mixed-connection profiles, and working recovery copies. Record identity labels; keep license contents out of the printed checklist and shared repository. |
| Server access | Client certificates/profiles, server address, Ditto listener address/port, group mapping and sync direction for the selected server exercise. |
| Sample content | Training locations, fresh marker names, chat prompts, a small harmless image, an operational Data Package and a supported GRG. |
| References | ATAK and WinTAK User Guides with installation appendices, TAK Server setup guide, Quick Reference, Instructor Guide, Learner Workbook and this checklist. |

### Prepare a quick recovery path

- Confirm how to restore the baseline profile and recover a failed import or activation on the selected build.
- Prepare the same issued identity for reset/rejoin and a replacement identity only if that exercise is selected.
- Name the available class support contact and the point at which an instructor should stop troubleshooting and switch equipment or defer an activity.
- Verify that presentation and screen-sharing arrangements do not expose issued QR codes, PDL contents or private credentials to the wrong audience.

Use the current product procedures for installation and logs. Do not depend on an unfinished runbook or an online download being available during class.

<!-- page: lab-setup | training -->

:::kicker
READINESS CHECKLIST / ROOM, DEVICES AND NETWORK
:::

## Set up the selected lab

### Room and devices

- [ ] Charge devices, connect power, label stations and place materials at each station.
- [ ] Verify readable computer and Android demonstrations from the learner seating positions.
- [ ] Install or stage compatible host applications, plugins and the WinTAK sync service according to the planned learner starting conditions.
- [ ] Apply or stage the issued identity and configuration artifacts. Check required location, nearby-device, Bluetooth and file permissions as applicable.
- [ ] Check sleep/power-saving behavior and a usable ATAK position source. Rehearse any position simulation needed indoors.

### Baseline network

- [ ] Connect the assigned instructor and learner stations to the class LAN; confirm peer communication/discovery is permitted.
- [ ] Apply and inspect the effective baseline from Instructor Guide preparation 0.2. Record actual transport, history, retention and file settings in its course-kit record.
- [ ] Draw the selected connections and identify every additional peer, retained copy and native ATAK/server path that could supply test data.
- [ ] Isolate alternate routes before a controlled test. Auto Sync off alone does not disconnect a device.

### Windows and server scenarios, when selected

- [ ] Verify WinTAK activation, sync service state, assigned connection path and expected Ditto peer.
- [ ] Confirm the Linux host/VM address, server service and normal standard-client connection before checking the Ditto bridge.
- [ ] Check the issued identity, listener reachability, client certificates where required, group mapping and synchronization direction using the TAK Server guide.
- [ ] Keep normal TAK Server and Ditto listener connections distinct. Isolate the Ditto test peer's ordinary server path during bridge verification.

If learners will install or activate components, rehearse that workflow first, then return their station to its specified starting condition.

<!-- page: lab-exercises-and-reset | training -->

:::kicker
READINESS CHECKLIST / EXERCISE CONTENT AND RESET
:::

## Rehearse the exercise kit

### Check content on the receiving device

- [ ] Use small, harmless files within the tested history and file-size limits. Prepare a fresh naming pattern for each round.
- [ ] Record a recognizable detail in the full photo. Verify full-file download and opening, not only its marker or thumbnail.
- [ ] Open/import the Data Package and record a named internal item and revision for the expected-answer reference.
- [ ] Load the GRG and record its exact filename/revision, one grid cell and two recognizable features.

### Prepare controlled scenarios

- [ ] Start every participating station with a successful baseline exchange before selecting a late joiner or destination.
- [ ] Isolate a late joiner before creating fresh scenario content. Account for Windows peers and server bridges that could relay it.
- [ ] For ferrying, verify the carrier has the complete file; end source contact before destination contact. Prevent another route from supplying the destination.
- [ ] For a mixed-connection test, rehearse the selected links on the actual devices. Record the observation interval and alternate-route checks; do not infer the path solely from enabled checkboxes.

### Rehearse recovery between learner turns

- [ ] Restore the assigned baseline and verify a new two-way item after an activity. Use fresh content if isolation failed.
- [ ] For logout/Remove and same-QR rejoin, preserve one intended peer with the complete RESET item/photo. Rehearse isolation, authentication and before/after observations on the class build.
- [ ] Stage the missing-photo example with a metadata-only receiver and a separate complete-file holder. Mark a prepared demonstration as a demonstration if the symptom cannot be reproduced reliably.
- [ ] Confirm the final content and identity disposition for every platform. Do not treat ATAK logout/Remove as device sanitization or a universal Windows/server reset.

The detailed setup and reset cards remain in the Instructor Guide. Record deviations there so the next instructor can reproduce the starting state.

<!-- page: lab-sign-off | training -->

:::kicker
READINESS CHECKLIST / HANDOVER
:::

## Confirm readiness before delivery

Have another instructor prepare the selected lab from the kit, checklist and referenced procedures. Record the actual result; a completed document build is not evidence that the lab works.

<!-- table-widths: 25 51 24 -->

| Selected scenario | Observable readiness result | Result / evidence |
| --- | --- | --- |
| ATAK without server | Intended peers exchange fresh position, marker and chat while alternate server/native paths are isolated. | __________<br>__________ |
| WinTAK with ATAK | Fresh supported content arrives in both directions on the intended path. Verify full files when included. | __________<br>__________ |
| Server bridge | Ditto peer and separate standard TAK client exchange the enabled data in the configured directions. Use the guide's broadcast-marker and mapped chat-room tests. | __________<br>__________ |

### Final readiness checks

- [ ] The selected scenarios, versions, equipment assignments, observation intervals and effective baseline are recorded.
- [ ] Each selected scenario has a successful rehearsal, known starting state and tested reset/recovery path.
- [ ] Every learner has a planned operating turn; the selected duration includes setup recovery and rotations.
- [ ] Offline artifacts open correctly; the receiving station can use the selected image, package and GRG.
- [ ] Record any blocked scenario, workaround, owner and delivery impact. Agree a reduced scope explicitly rather than reporting an untested scenario as ready.

### Handover record

Prepared by ____________________ Date __________

Independent instructor ____________________ Date __________

Kit inventory / baseline / evidence location ______________________________

Remaining blockers and owner ________________________________________

Delivery scope agreed by ____________________ Date __________

Keep the completed record with the class kit. Route technical and release approval through the owning reviewers; rehearsal sign-off does not establish approval for broader distribution.
