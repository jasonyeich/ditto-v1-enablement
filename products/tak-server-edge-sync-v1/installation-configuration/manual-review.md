# Administration manual reconciliation

Editorial decisions agreed with Jason on 30 November 2026. These decisions do not constitute publication approval or live acceptance testing.

Reference: supplied *Ditto TAK Server Plugin System Administration Manual*, document 1.0 draft, October 2026, applying to plugin 2.0.x. This publication remains limited to the v1 workflow and its recorded source baseline.

## Changes adopted

- Clarified that group filtering applies to files entering Ditto from TAK Server, while files uploaded from Ditto receive all-groups access in the reviewed implementation. The plugin's `FileConverter.java` leaves group assignment commented out; TAK Server's `DistributedPluginFileApi.newFile` supplies an all-groups vector. Narrowed the group-isolation check to a marker and explicitly excluded Ditto-to-TAK file uploads.
- Added conditional guidance for the startup summary described in the supplied manual: configured count, fully started apps, and no partial starts or failures. The summary is absent from the recorded plugin source baseline, so the guide does not require its presence or claim an exact log format. Startup status remains separate from the required two-client delivery checks.

## Existing guidance retained

- The v1 example omits the TAK Server REST credential block. Administrator HTTPS access remains documented separately.
- Maintenance guidance already calls for stopping the plugin before backing up its data directory and preserving the JAR, YAML, PDL and consistent data backup. The supplied manual's backup command omits the data directory despite its label; that command was not adopted. No uninstall procedure was added. The earlier concern that PDL deletion would affect non-Ditto plugins was withdrawn as unsupported.
- Broader role-based access guidance, v2 workflows, and the newer file-bridging skip/opt-in behavior described in the supplied manual remain outside this pass.

## Remaining verification

The inspected plugin baseline is `31358ac15fd1fbf1396d8aa1266e774b27e90d48`. Source review does not establish the behavior of a different deployed JAR. Live acceptance checks remain pending; see `release-review.md` for the current checklist and deferred findings. The historical numbering and footer notes in `reviews/tak-server-conversion.md` were resolved by the subsequent editorial pass described below.

## Publication verification

Built the affected publication on 30 November 2026: fourteen pages, with pagination, topic height, horizontal overflow, assets and internal references passing the build checks. Inspected the complete rendered PDF in a page overview and reviewed changed pages 6, 9 and 11 at reading size. The existing appearance is retained, with no clipping or overlap observed. No shared tooling or styles changed. Generated PDF and previews are kept in the ignored publication `dist/` directory. This verifies rendering only; human release approval and live acceptance remain pending.

## Full-guide review follow-up

Jason authorized findings 1, 2 and 6–8 on 30 November 2026, clarified finding 5, and deferred findings 3 and 4. The resulting pass specifies marker broadcast, defines the baseline chat rooms, matches the plugin JAR build to the installed TAK Server version, and removes Java requirements from the operator guide. Internal acceptance tasks and source notes move to `release-review.md`; they remain pending. The guide now has thirteen operator pages, sequential sections 1–11 (section 3 intentionally continues over two pages), and a Review draft 03 footer dated 30 November 2026. This resolves the duplicate section 5 and stale edition text identified in the historical conversion notes without altering those historical records.

Rebuilt and inspected Review draft 03: thirteen pages; build checks for page count, topic height, overflow, assets and references passed. Separately verified YAML parsing and export consistency, PDF destinations, revision metadata, section order, and removal of Java and publication-review instructions from operator content. Inspected all pages in overview and changed prerequisite, installation, ATAK preparation and exchange-test pages at reading size; no clipping or overlap observed. Live acceptance and publication approval remain pending.
