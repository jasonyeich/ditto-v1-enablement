# ditto-v1-enablement

Editable product documentation, training material, and shared PDF publishing tools.

Four ATAK publications are ready for conversion review: the User Guide (33 pages, including its installation/configuration appendix), Quick Reference (2 pages), Instructor Guide (27 pages), and Learner Workbook (20 pages). The manuals preserve Review Draft 18; the training companions preserve Draft 05 and working format 04.

## Edit and build

Install Node.js 22 or later. From this folder:

```sh
npm ci
npx playwright install chromium
npm run list
npm run build -- atak-user-guide
npm run build -- atak-quick-reference
npm run build -- atak-instructor-guide
npm run build -- atak-learner-workbook
npm run check
```

To build every converted publication:

```sh
npm run build -- all
```

PDFs, browser previews, page maps, extracted examples, and build reports appear in `dist/<publication-id>/`. Generated files are ignored by Git. Open `preview.html` for a convenient preview; the PDF is authoritative for pagination. The User Guide preview contains its editable body; the final PDF also includes two retained opening pages.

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
- `themes/`: shared manual and training visual styles.
- `tools/`: shared build and verification tools.
- `publications.json`: inventory of buildable and planned publications.
- `reviews/`: conversion status, open issues, and acceptance checklist.
- `originals/`: optional local reference copies, excluded from Git.

Future TAK Server and WinTAK material belongs under its own product folder. Cross-product architecture and deployment guides can use `systems/<system-name>/<publication>/`. Add folders when real content exists.

## Authoring conventions

Edit `guide.md` for prose, headings, tables, and examples. Put screenshots and diagrams in that publication's `assets/` folder. Each `document.json` supplies title, edition, PDF name, and layout options. Manual formatting belongs in `themes/ditto.css`; the training companions use `themes/training.css`. Publication-specific formatting belongs beside that publication. Training margins and running headers are selected by its manifest. The two training companions have separate Markdown sources; verification checks that their 56 shared action numbers and titles match.

These documents use Markdown with a small set of layout directives. See [AUTHORING.md](AUTHORING.md). This preserves the established design, but it requires occasional layout work when content grows. A Markdown editor with preview is useful; its generic preview will not show our custom panels and columns. Use the generated HTML/PDF to check the finished layout.

Use Git history for revision history; avoid draft numbers in editable source filenames. Keep the visible edition in metadata accurate. Do not silently change release dates while making formatting changes. The preserved User Guide opening pages carry their own edition text and must be updated separately when that edition changes.

## Review and publication

1. Edit one publication on a branch; build it and inspect every affected PDF page.
2. Build all publications after changing shared styles or tools, then run `npm run check`.
3. Review source changes alongside the PDFs. Record content and visual approval in `reviews/conversion-status.md`.
4. Publish approved PDFs as release attachments or through an agreed distribution channel. Keep generated PDFs out of source commits.

`npm run check -- --audit-import` checks the four publications against their frozen Word text baselines. This is a one-time migration check; later editorial changes may intentionally differ. Do not refresh those baselines to hide a conversion omission.

The accepted layout currently uses macOS Arial and Menlo fonts. Other systems need equivalent fonts and a visual review; the page-count guard will flag pagination changes. A future CI environment should pin the browser and fonts as well as the dependencies.

Local builds are established first. Automated pull-request builds and release uploads are the next infrastructure step after pilot acceptance. No automatic publishing is configured yet.
