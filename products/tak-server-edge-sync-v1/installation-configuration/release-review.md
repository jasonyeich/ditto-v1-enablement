# Publication review and release checks

Internal review material moved from the operator guide on 30 November 2026. These tasks remain pending unless separate evidence records their completion. Authorization to make editorial changes is not publication approval.

## Validate the installation path

Record the supplied plugin JAR and download location, the TAK Server version it was built for, and the plugin service unit. Test permissions, restart behavior and the logging environment on the target deployment. Java setup belongs to the prerequisite TAK Server installation and is not a separate plugin requirement in this guide.

The filename `ditto-edge-sync-tak-server-2.0.0-3759db1-takserver-5.6-all.jar` was supplied by Jason as an illustrative naming example. It does not establish that this exact binary has been tested or approved. The plugin release number is distinct from the v1 document schema.

## Validate the v1 workflow

Test the mesh configuration on the target release: identity, listener, group routing, ungrouped messages and files, and Data Package wrapping. Check the broadcast-marker and Ditto-group-chat / All-Chat-Rooms procedures against the selected client builds.

Have a second person complete startup, ATAK connection and exchange checks without assistance. Record tester, date, exact versions, markers, PLI, chat, alerts, files and reconnection. Add screenshots from the validated build where useful.

## Validate maintenance and administration

Test PDL replacement and rollback, including store compatibility. Define attachment retention and backup procedures. If writable administration is added, verify administrator access and non-admin rejection first.

## Deferred findings

Jason explicitly deferred these findings on 30 November 2026; they remain unresolved:

- Finding 3: provide concrete file upload/download steps for the chosen standard client, including required group metadata.
- Finding 4: explain how to prepare a client outside the mapped group for the isolation check, or how to change and restore the existing test client's membership.

Broader RBAC guidance and v2 workflows remain outside the current pass.

## Source baseline and scope

Baseline: plugin main at `31358ac15fd1fbf1396d8aa1266e774b27e90d48`, initially inspected 17 November 2026 and rechecked during the 30 November review. This source identifies plugin version 1.1.0 and TAK Server plugin dependency 5.7-release-43. Source review does not establish a live acceptance pass or behavior of a different deployed binary.

Primary source: the plugin README sections on requirements, file locations, configuration, administration, troubleshooting and ATAK connections. Cross-checks: shipped YAML, configuration classes, DittoManager, collection managers and file upload handling. Supporting references: `transport-configuration.md` and `ATP1-Ditto-TAK-Server-v1-Schema.md` under the plugin repository's `docs/` directory. Prefer implementation details when older examples differ.

Scope: FDE-421. License generation tooling and v2 Mission API deployment remain outside this procedure.

Repository: https://git.tak.gov/ditto/ditto-edge-sync-tak-server
