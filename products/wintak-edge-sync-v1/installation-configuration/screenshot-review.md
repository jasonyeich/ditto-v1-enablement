# Draft 04: connection workflow and screenshot review

30 November 2026. Requested changes: use LAN discovery for normal ATAK–WinTAK setup; use the Ditto TAK Server plugin as the primary explicit TCP example; retain ATAK static TCP as optional troubleshooting. Incorporate supplied screenshots only where readable and relevant. Human content/release approval remains pending.

## Connection changes

Section 4 makes LAN discovery the normal shared-network workflow. Section 4.1 now connects WinTAK's Ditto TCP Client to the Ditto TAK Server plugin listener, distinguishing it from standard TAK client connectors and web administration. The endpoint, exposed port, identity and mesh formation come from the deployment administrator. Port 4000 is identified only as the server guide's example. SharedKey plus OIDC mesh-derived ports remain qualified.

Section 6.2 retains the ATAK listener / WinTAK client and reverse-direction examples solely as optional discovery diagnostics or explicitly planned fixed-peer deployments. Record and restore the original profile. The server bridge and direct ATAK exchange have distinct verification instructions.

Server reference: `products/tak-server-edge-sync-v1/installation-configuration/guide.md`, especially mesh configuration, network access, startup checks and exchange verification. No server configuration was changed or executed.

## Incorporated screenshots

Originals are unchanged in `/Users/jason/Downloads/WinTAKScreens/`. Assets are faithful rectangular crops; no UI text, state or controls were fabricated, rearranged or retouched. Coordinates below are source pixels `(left, top, right, bottom)`.

| Source | Publication asset | Crop | Use |
| --- | --- | --- | --- |
| ImportedSuccessfully.png | assets/wpk-import-success.png | 1571, 144, 1916, 300 | IC01: WPK Import Manager success. Explicitly distinguished from PDL import/activation success. The visible filename is an example, not the approved release matrix. |
| NotLicencedandToolBar.png | assets/ditto-tools-button.png | 0, 49, 85, 141 | IC02: Ditto ribbon button. The prose directs the operator to Tools; WPK drop/trust evidence remains pending. |
| NotLicencedandToolBar.png | assets/license-required.png | 1572, 145, 1919, 455 | IC04: unactivated banner and Upload PDL File. File picker and PDL success/restart captures remain pending. |
| Connected.png | assets/connected-status.png | 1575, 175, 1899, 516 | LAN section: connected status, one peer and local document counts. Does not establish the transport used, peer identity or two-way content delivery. |
| NoNetFramework.png | assets/missing-net-runtime.png | 97, 62, 588, 378 | Section 6.1: missing .NET runtime dialog. Preserves the x86/x64 inconsistency and explains the x64 release requirement alongside it. |

Source SHA-256 values:

| Source | SHA-256 |
| --- | --- |
| ImportedSuccessfully.png | d265e7290da03f83fc7f83588f53fee40189160783837ee10b601d32d83c3e15 |
| NotLicencedandToolBar.png | ff11afce8b2af210689207b7fc1e5de1be3299a53dcd10685475aa4a7736b893 |
| Connected.png | 37e7c48463eabeea2a9e968068489e7e16790648686ef696233d5fbc3155aa99 |
| NoNetFramework.png | 1a0f1b104f9997e3fae479c4505fa8e33e13476392c6a0379314b9490ec1fbe3 |

## Omitted captures and remaining evidence

- **InstallNetFramework1/2/3.png:** these show Microsoft **.NET SDK 8.0.428 x64**, not .NET Framework 4.8.1 or the standalone runtime installer. The completion screen lists included .NET 8.0.34 runtimes. Documenting this sequence as required runtime installation would be misleading. Section 6.1 explains why an SDK installation can resolve the runtime dependency without making it an operator prerequisite.
- **DownloadNetFramework.png:** the page shows several download products, with the SDK and ASP.NET Core sections prominent; the base runtime choice needed for the console service is not visible. Use the official link and precise product/architecture instructions instead of an ambiguous screenshot.
- **PlubinLocation.png:** a DLL in the Plugins folder is not proof that all WPK/service assets are installed correctly. Do not generalize this view into an EXE or WPK installation-path procedure.
- **Screenshot 2026-11-30 131457.png / 131522.png:** useful future User Guide context for dashboard and mesh viewer, but full map screenshots make the controls too small in the setup layout. The connected crop already covers the relevant setup status. The mesh viewer's transport legend is not evidence that all Windows transports are supported.

Retain remaining capture IDs and unresolved review notes. IC09 now means the WinTAK client configured for the server plugin; IC10 is the optional ATAK diagnostic. No screenshot was used to stand in for missing PDL success, authentication, transport settings or two-device exchange evidence.

## Runtime evidence and release review

[Microsoft's .NET 8 download page](https://dotnet.microsoft.com/en-us/download/dotnet/8.0), checked 30 November 2026, distinguishes SDK, .NET Runtime, ASP.NET Core Runtime and Desktop Runtime; it confirms that the SDK and Desktop Runtime include the base runtime. Section 6.1 uses the base Windows x64 runtime for the current `net8.0` console service, and retains the separate `net481` plugin requirement. It does not pin the screenshots' patch or SDK version as a release requirement.

The same Microsoft page now marks .NET 8 out of support, matching the warning visible in the supplied download capture. Resolve the approved runtime/plugin upgrade plan before publication. Do not silently substitute another major runtime for the current service. This is an unresolved release review item, not evidence of a tested upgrade.

## Verification

The affected publication builds at twelve pages with five screenshot crops, valid internal references and no horizontal or topic-height overflow. All twelve rendered pages were inspected; the LAN, server connection and runtime pages were also reviewed at larger size. `npm run check` passed the WinTAK publication checks, then stopped on a stale TAK Server PDF associated with a separate concurrent edit to that publication. That source and its generated files were not changed by this task. `git diff --check` passed.

No Windows runtime installation, ATAK diagnostic or server exchange was executed in this pass. The frozen Draft 02 conversion baseline remains unchanged; Draft 03 decisions in `manual-review.md` are historical and superseded here where the connection workflow or capture plan changed. Build verification is not release approval.
