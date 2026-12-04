# ditto-v1-enablement

Editable product documentation, training material, and shared PDF publishing tools.

## Document inventory

Thirteen document outputs are included: eleven generated publications and two completed artifacts preserved in their supplied formats. The inventory, build list and numbered `dist/` folders follow the same reading order. Source folders remain organized by product.

### User guides

| Document | Current edition or status | Length | Repository source or supplied file | Build handling |
| --- | --- | --- | --- | --- |
| ATAK Quick Reference Guide | Review Draft 18 | 2 pages | [Quick Reference](products/atak-edge-sync-v1/quick-reference/) | Generate PDF |
| ATAK User Guide, including Appendix A | Review Draft 18 | 33 pages | [User Guide](products/atak-edge-sync-v1/user-guide/) | Generate PDF |
| WinTAK User Guide, including Appendix A | Review Draft 05 | 21 pages | [WinTAK everyday use](products/wintak-edge-sync-v1/user-guide/) | Generate PDF |
| TAK Server Installation and Configuration | Review Draft 03 | 13 pages | [TAK Server setup](products/tak-server-edge-sync-v1/installation-configuration/) | Generate PDF |
| License Manager User Guide | Review Draft 01 | 13 pages | [License Manager](products/license-manager/user-guide/) | Generate PDF |

### Training material

| Document | Current edition or status | Length | Repository source or supplied file | Build handling |
| --- | --- | --- | --- | --- |
| Concepts and Architecture: Student Briefing | Draft 03 | 11 pages | [Student briefing](systems/edge-sync-v1/student-briefing/) | Generate PDF |
| Edge Sync v1 Learner Workbook | Draft 08 | 26 pages | [Learner Workbook](products/atak-edge-sync-v1/learner-workbook/) | Generate PDF |
| Concepts and Architecture: Instructor Reference | Draft 04 | 14 pages | [Instructor reference](systems/edge-sync-v1/concepts-architecture/) | Generate PDF |
| Edge Sync v1 Instructor Guide | Draft 09 | 34 pages | [Instructor Guide](products/atak-edge-sync-v1/instructor-guide/) | Generate PDF |
| Instructor Lab Preparation | Draft 01 | 6 pages | [Equipment, kit and readiness checklist](systems/edge-sync-v1/instructor-lab-preparation/) | Generate PDF |

### Overviews and briefings

| Document | Current edition or status | Length | Repository source or supplied file | Build handling |
| --- | --- | --- | --- | --- |
| TAK v1 One Pager | Completed as supplied by Jason, 30 Nov 2026 | 2 pages | [Supplied PDF](systems/edge-sync-v1/one-pager/TAK_Edge_Sync_v1.pdf) | Copy unchanged |
| Ditto Edge Sync for TAK: v1 Capability Briefing | Draft 03 | 11 slides | [Capability briefing](systems/edge-sync-v1/capability-briefing/) | Generate PDF and presenter notes |
| TAK v1 Leadership Briefing | Completed as supplied by Jason, 30 Nov 2026 | 9 slides | [Supplied PowerPoint](systems/edge-sync-v1/leadership-briefing/Ditto_TAK_v1_Leadership_Briefing.pptx) | Copy unchanged |

The one-pager and leadership briefing retain their supplied content and appearance. “Completed as supplied” records Jason’s stated status; this import does not record a separate reviewer approval or authorize distribution. The one-pager is a two-page PDF, and its editable authoring source was not supplied. The leadership PowerPoint remains editable. Their provenance and checksums are recorded beside each file.

ATAK and WinTAK each publish one **User Guide with Appendix A: Installation and Configuration**. There are no standalone installation guides or alternate combined editions for these products. ATAK retains its two opening pages. WinTAK uses the original TAK cover artwork from the supplied manual, with the current guide title and review edition. WinTAK body and appendix remain separate editable sources assembled into the single User Guide PDF. The TAK Server Installation and Configuration Guide remains a standalone administration procedure.

The training companions retain the 56 paired ATAK actions and working format 04. Instructor Lab Preparation covers equipment, offline kit and readiness; the Instructor Guide owns activity setup/reset and the effective baseline record. WinTAK participation is an optional appendix; the TAK Server appendix remains a template for focused development. The WinTAK guide uses selected screenshots without required capture slots. Everyday tasks and logs belong to the main body; WPK/PDL setup, connection profiles and settings belong to Appendix A. Build verification is separate from content/release approval; open items and pending acceptance are recorded in [review status](reviews/conversion-status.md).

## Edit and build

Install Node.js 22 or later. From this folder, generate all eleven editable publications and copy the two supplied artifacts:

```sh
npm ci
npx playwright install chromium
npm run build -- all
npm run check
npm test
```

Use `npm run list` to see individual publication IDs in the same grouped order. Build one publication with, for example, `npm run build -- wintak-user-guide`.

The output folders are numbered so file browsers display the intended sequence:

```text
dist/
  01-user-guides/
    01-atak-quick-reference/
    02-atak-user-guide/
    03-wintak-user-guide/
    04-tak-server-installation-configuration/
    05-license-manager-user-guide/
  02-training-material/
    01-edge-sync-v1-student-briefing/
    02-atak-learner-workbook/
    03-edge-sync-v1-concepts-architecture/
    04-atak-instructor-guide/
    05-edge-sync-v1-instructor-lab-preparation/
  03-overviews-and-briefings/
    01-edge-sync-v1-one-pager/
    02-edge-sync-v1-capability-briefing/
    03-edge-sync-v1-leadership-briefing/
```

Each publication folder contains its PDF or preserved file, plus any generated preview, page map, examples and build reports. Generated files and distribution copies are ignored by Git; the two supplied originals are tracked in their publication folders. Open `preview.html` for a convenient preview where provided; the PDF is authoritative for pagination. The ATAK User Guide PDF includes two retained opening pages; WinTAK includes its TAK cover.

Current output paths follow the inventory above. Existing checkouts can retain stale folders from previous layouts or retired standalone/combined editions; the builder does not delete those automatically.

Save and rebuild automatically while editing a single publication:

```sh
npm run build -- atak-quick-reference --watch
```

Refresh the preview after a rebuild. Stop watching before using `all`. You can use an installed Chrome with `CHROME_PATH` instead of downloading Chromium; the builder also detects the standard Mac Chrome location. First-time dependency/browser setup requires internet access. The builder can use the bundled Codex dependencies on this computer; ordinary contributors should use `npm ci`.

## Where things live

- `products/atak-edge-sync-v1/user-guide/`: Markdown, screenshots, diagrams, document metadata, and conversion evidence.
- `products/atak-edge-sync-v1/quick-reference/`: Markdown, images, metadata, and the compact card layout.
- `products/atak-edge-sync-v1/instructor-guide/`: training Markdown, metadata, and source evidence.
- `products/atak-edge-sync-v1/learner-workbook/`: training Markdown, screenshots/diagrams, metadata, and source evidence.
- `products/wintak-edge-sync-v1/installation-configuration/`: WinTAK Appendix A source, metadata, screenshots and review evidence; assembled into the User Guide, with no separate published output.
- `products/wintak-edge-sync-v1/user-guide/`: everyday operation, TAK cover artwork, selected screenshots, combined-edition metadata and editorial review.
- `products/tak-server-edge-sync-v1/installation-configuration/`: TAK Server setup Markdown, editable connection diagram, metadata, and source evidence.
- `systems/edge-sync-v1/concepts-architecture/`: instructor-reference Markdown, source registers, editable diagrams and metadata.
- `systems/edge-sync-v1/student-briefing/`: broad-audience briefing Markdown, editable diagrams, local layout and metadata.
- `systems/edge-sync-v1/capability-briefing/`: capability deck Markdown, presenter notes, artwork, local layout and metadata.
- `systems/edge-sync-v1/instructor-lab-preparation/`: instructor equipment, offline kit and readiness checklist; includes the Notion source snapshot and reconciliation review.
- `systems/edge-sync-v1/one-pager/`: supplied finished PDF and provenance metadata.
- `systems/edge-sync-v1/leadership-briefing/`: supplied finished PowerPoint and provenance metadata.
- `themes/`: shared manual and training visual styles.
- `tools/`: shared build and verification tools.
- `publications.json`: inventory of generated publications and preserved supplied artifacts.
- `reviews/`: conversion status, open issues, and acceptance checklist.
- `originals/`: optional local reference copies, excluded from Git.

Cross-product architecture and deployment guides can use `systems/<system-name>/<publication>/`. Add folders when real content exists.

## Authoring conventions

Edit `guide.md` for prose, headings, tables, and examples. Put screenshots and diagrams in that publication's `assets/` folder. Each `document.json` supplies title, edition, PDF name, and layout options. Manual formatting belongs in `themes/ditto.css`; the training companions use `themes/training.css`. Publication-specific formatting belongs beside that publication. Training margins and running headers are selected by its manifest. The two training companions have separate Markdown sources; verification checks that their 56 shared action numbers and titles match. Appendix A covers optional WinTAK participation through a LAN and phone-side transports; Appendix B is a development template for a larger TAK Server appendix, not a completed delivery activity.

These documents use Markdown with a small set of layout directives. See [AUTHORING.md](AUTHORING.md). This preserves the established design, but it requires occasional layout work when content grows. A Markdown editor with preview is useful; its generic preview will not show our custom panels and columns. Use the generated HTML/PDF to check the finished layout.

Use Git history for revision history; avoid draft numbers in editable source filenames. Keep the visible edition in metadata accurate. Do not silently change release dates while making formatting changes. The preserved User Guide opening pages carry their own edition text and must be updated separately when that edition changes.

## Review and publication

1. Edit one publication on a branch; build it and inspect every affected PDF page.
2. Build all publications after changing shared styles or tools, then run `npm run check`.
3. Review source changes alongside the PDFs. Record content and visual approval in `reviews/conversion-status.md`.
4. Publish approved PDFs as release attachments or through an agreed distribution channel. Keep generated PDFs out of source commits. Supplied finished artifacts are tracked originals, with provenance metadata beside them.

`npm run check -- --audit-import` checks the six publications against their frozen Word text baselines. This is a one-time migration check; later editorial changes may intentionally differ. Do not refresh those baselines to hide a conversion omission.

The accepted layout currently uses macOS Arial and Menlo fonts. Other systems need equivalent fonts and a visual review; the page-count guard will flag pagination changes. A future CI environment should pin the browser and fonts as well as the dependencies.

Local builds are established first. Automated pull-request builds and release uploads are the next infrastructure step after pilot acceptance. No automatic publishing is configured yet.

## Standalone concept publications

The **Concepts and Architecture: Instructor Reference** provides deeper explanations, quick answers, architecture examples, security qualifications and source registers. The **Student Briefing** is an independent visual narrative about Ditto, synchronization, CRDTs, connections, encryption and TAK integration. Each has its own Markdown source, diagrams, document metadata and build command listed above.

Both use the training appearance through `layout: training-reference`, without joining the operating course's paired action hierarchy. Their catalog entries use `origin: authored`; they have no frozen Word-conversion baseline. Normal build, link, overflow and freshness checks apply. Source judgments and review history are in [the concepts review record](reviews/edge-sync-v1-concepts.md). Content/security review, rehearsal and named human acceptance remain pending.

## Capability briefing deck

Build `edge-sync-v1-capability-briefing` for an 11-slide widescreen PDF and `preview.html`. The build also writes `presenter-notes.html` and `speaker-notes.json` with per-slide source context. Edit its Markdown, metadata and local assets together. This registered edition uses the repository's HTML/PDF workflow; standalone PowerPoint drafts remain historical prototypes outside the repository, and this build does not generate PowerPoint files. The [review record](systems/edge-sync-v1/capability-briefing/review.md) preserves provenance and unresolved release checks. Build verification does not establish content or distribution approval.
