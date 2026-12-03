# Screenshot provenance and safe regeneration

Captured 3 December 2026 from License Manager source commit `6e5eeacbeb243b77e955988b0b3b17a93a5128f7` in `/Users/jason/code/apps/dto-tactical-license`. The capture uses an isolated copy of `web/`, a new SQLite database outside both repositories, and a browser viewport of 1440 × 960 (1440 × 680 for ODLs and Activity) at device scale factor 1.5. The application code and installed operator database were not edited for capture.

All organization names and labels begin `DEMO ONLY`. The OLT field contains base64 of the literal warning `DOCUMENTATION DEMO ONLY - NOT A DITTO OFFLINE LICENSE TOKEN`. It was not obtained from Ditto Portal or a real license. Demo SharedKeys and ODL encryption keys are generated locally for this temporary dataset. Each screenshot has a yellow documentation warning added to the rendered page; the remainder is the application's rendered interface. These are actual UI captures, not generated mockups.

The QR codes are structurally encoded PDL examples carrying that deliberately invalid OLT. They must not be used for device provisioning. Format acceptance by this tool does not confer entitlement. No issued OLT, customer identity, customer key or production database was used.

## Assets

| File | Screen |
| --- | --- |
| `pdl-library.png` | Gallery of two fictional PDL records, one marked deployed |
| `odl-manager.png` | Fictional active ODL |
| `create-pdl.png` | Create PDL source, identity and license details |
| `pdl-detail.png` | Saved fictional PDL, QR, exports and ATAK actions |
| `refresh-pdl.png` | Refresh form for that fictional identity |
| `inspect-pdl.png` | Inspector input screen |
| `activity.png` | Derived activity and handoff status for the demo records |
| `ditto-mark.png` | Existing repository header logo, reused from the TAK Server guide |

## Reproduce

1. Prepare a disposable copy of the application's `web/` source and install its declared dependencies. Do not copy `.data/`, `data/`, `.next/` or any real license files. The capture machine's existing dependencies lacked `jsqr`; the temporary environment needs the declared `jsqr@1.4.0` package as well.
2. With the demo server stopped, run `tools/seed-demo.cjs` from this publication, passing the temporary app root and a **new** temporary database path. The script refuses to alter an existing database. It calls the application's own ODL/PDL/QR generators.
3. Start that temporary app on loopback port 3107 with `DB_PATH` set to the new demo database and `PDL_DEFAULT_PASSWORD=GuideDemoOnly`. Use the application's documented development startup process. This capture used webpack to support an external dependency directory. Never use the demo password for a real installation.
4. Run `tools/capture-demo.cjs http://127.0.0.1:3107 /path/to/demo-records.json`. The records file is written beside the demo database. The capture uses Playwright and an installed Chrome; `CHROME_PATH` can override the executable. Local dependencies or the Codex bundled Playwright runtime are supported.
5. Review every image and verify the QR payload's token is the documentation marker before committing any new assets. Rebuild and inspect the guide PDF. Stop the temporary server afterwards.

Dates, random IDs and generated keys change on each seed. The images capture the current UI, including its Beta/dev badges and any stale display labels; those labels do not independently establish a released application version.
