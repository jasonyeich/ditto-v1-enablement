# Authoring and layout

Each publication is independently editable and buildable. Start with its Markdown source and keep its images beside it. The build produces both an HTML preview and a PDF.

## Page topics

Begin each topic with a stable page marker. Keep its ID unchanged so contents links remain valid:

```md
<!-- page: dashboard | standard -->

# 1 Dashboard

Your text here.
```

Profiles available in the shared theme: `standard`, `compact`, `reference`, and `codepage`. Quick Reference uses its local `cards` profile; the training companions use `training`; the WinTAK setup guide uses `wintak`. A topic starts a new page. The builder checks page count, missing images, internal links, and horizontal overflow. It also checks topic height at the print content width. These checks supplement visual inspection.

`[Dashboard](#dashboard)` creates a topic link. `[[page:dashboard]]` inserts the final PDF page number, including retained front matter. The builder repeats pagination until those numbers stabilize.

## Panels and columns

```md
:::panel

## Heading

:::columns 36

![Screenshot](assets/screenshot.png)

:::next

Text on the right.

:::

:::
```

The number is the left column percentage. Blocks can nest, and each block must close. Use `:::gallery 3` for three columns of images, or `:::small 68` to limit a screenshot to 68% of its container. These are layout extensions, so plain GitHub Markdown won't render them as styled components.

Use ordinary Markdown tables and fenced code blocks. Keep examples literal; the build never executes manual instructions. A comment `<!-- example: sample.pref -->` immediately before an XML or JSON fence exports its contents into the build's `examples/` folder.

## Images and front matter

Use descriptive filenames and image descriptions. Screenshots remain raster images; letter callouts are editable SVG overlays. Some original diagrams contain text inside the image. Their labels require editing the image or replacing it with an editable diagram later.

The User Guide's two opening pages remain a PDF asset, as allowed for the pilot. The body is editable Markdown, including the installation/configuration appendix. Rebuilding does not regenerate the retained opening pages from Markdown.

## New publications

Create a product/publication folder, `guide.md`, `assets/`, and `document.json`. Register it in `publications.json`. Entries with status `pilot` generate publications; entries with status `preserved` copy supplied artifacts unchanged. Copy a current manifest as the starting point, change its metadata, and give it a distinct output name. Use `expectedPages` as a deliberate layout guard; change it after reviewing an intentional pagination change.

Composite editions can reuse canonical publications as appendices; see the WinTAK assembly convention below. Shared branding and publishing tools retain one home.

## Training companions

The training theme preserves the Draft 05 black Arial heading hierarchy, shaded learning outcomes, green tables, margins, diagrams, form lines, and running edition text. The documents keep their own sources and page markers. Actions and titles must match between instructor and learner versions; their teaching text and expected-result wording may differ by audience.

Training headings use `#` for course/module titles, `##` for activity titles, `###` for section headings, and `####` for actions. An action number such as `3.2.1` stays stable across both companions.

Use these named layout blocks:

- `:::kicker`: the page's course/activity category and audience.
- `:::caption`: timing, image captions, continuation notes, or writing lines.
- `:::outcome`: the learning-outcome label and text together in a shaded panel.
- `:::step`: an action heading, its instruction, and its result as one printable group.
- `:::result`: the indented expected result or instructor observation inside a step.

For example:

```md
:::step

#### 1.1.1 Check the supplied versions

Instruction text.

:::result

**Expected result** The observable result.

:::

:::
```

Use `<!-- table-widths: 21.43 78.57 -->` before a table to retain its column percentages. Preserve `<br>` breaks in form fields; those breaks leave the original writing areas legible. Standard Markdown hard breaks preserve separate lines in learner details and scenario cards.

The two training documents retain the Draft 05 action hierarchy and rehearsal qualifications. A conversion does not approve a course for delivery. Future changes to activity content should be reviewed in both companions. If an intentional revision changes the 56-action Draft 05 baseline, update the companion-count guard after reviewing the new hierarchy.

## Screenshot slots and reserved panel space

Use screenshots where they clarify a procedure. WinTAK uses selected screenshots; the earlier twelve-slot capture plan is historical. If a future draft needs an explicit capture placeholder, `:::placeholder 175` reserves its minimum height in points. Do not add capture slots merely to make every procedure look alike.

A panel can reserve room with `:::panel 272`, where the number is its minimum height in points. Content can grow; the builder will flag overflow or changed pagination. This retains the draft's room for future screenshots without flattening a page into an image. Ordinary `:::panel` blocks keep their existing behavior.

The optional `footerNote` field in `document.json` supplies publication-specific footer context. WinTAK identifies its User Guide and Appendix A. Publications without this field retain their existing footer links.

## YAML examples across pages

A `<!-- example: single-mesh.yaml -->` comment immediately before a fenced `yaml` block exports it under the publication’s `dist/…/examples/` folder. Repeat the same filename before later fragments to join them in document order with a newline. Preserve indentation. The guide’s two fragments form one YAML document. XML and JSON examples use the same export convention. These are reference files; the builder does not execute them.

## Optional training appendices

Draft 08 retains the 56-action Draft 05 ATAK hierarchy and format 04. Appendix A covers optional WinTAK participation on the LAN with ATAK devices using other transports; Appendix B is a provisional TAK Server teaching template for a later focused pass and may grow beyond Appendix A. Appendices do not prescribe insertion points or add a separate product course. Keep the base-course pointer brief.

The appendix topics use stable `appendix-` page IDs and A.1–A.2 / B.1–B.2 labels outside the numbered ATAK action sequence. B.2 is currently instructor-only development guidance. Diagrams shared by the instructor and learner appendices must agree; keep matching editable SVG assets byte-identical and update both copies together. No shared content assembly is introduced in this pass.

Candidate network diagrams are not release-test evidence. Keep transport concurrency, group routing and content restrictions visible until the actual release/equipment is rehearsed. Installation details remain in the individual product guides; supply the applicable guides offline. Additional product User Guides remain separate publications. Preserve frozen migration baselines; record intentional editorial changes and live rehearsal separately.

## Standalone training references

Use `layout: training-reference` with the training theme for a concept/reference publication that shares the training appearance but has no paired action hierarchy. The existing `training` layout and 56-action companion check remain unchanged. New authored publications use `origin: authored` in the catalog; the migration-only import audit skips them because they have no frozen conversion baseline. Normal build/link/overflow/freshness checks still apply. The Concepts and Architecture instructor reference and student briefing are independently editable/buildable; neither is included into the operating companions.

## One User Guide per client product

ATAK and WinTAK each publish one User Guide containing Appendix A: Installation and Configuration. Do not register separate setup outputs or alternate “with appendix” editions for these products. The ATAK appendix remains in its canonical User Guide Markdown. WinTAK keeps its body and appendix in separate source folders, but `wintak-user-guide` is their only output.

The WinTAK manifest includes `appendices: [{ "publication": "wintak-installation-configuration", "prefix": "setup-", "heading": "Appendix A Installation and configuration", "label": "APPENDIX A  INSTALLATION AND CONFIGURATION" }]`. Its setup catalog entry has `status: component`, with no group/order or output of its own. Components are editable source inputs, excluded from `npm run list`, direct builds and `all`. Source assets, styles and metadata remain with their source folder. The combined output fingerprint includes both sources and assets.

Appendix topic IDs, local links, page references, image paths and ID selectors are qualified with the prefix. Use `[[publication:wintak-installation-configuration#import-pdl|Appendix A: import the PDL]]` for a validated internal reference. Reciprocal references to `wintak-user-guide` resolve to the body’s actual page. Running headers switch at the appendix; page numbering includes the cover. Section numbering stays local within Appendix A.

For WinTAK, `frontMatterPages: 1` and a `cover` object in `document.json` place the original TAK artwork before the body. The cover’s `artwork` path must be within the publication’s assets. Its `title`, `subtitle`, `detail` and `edition` are editable text over the original artwork, generated by the normal PDF build. Cover text is checked against the title-band width. Do not copy the reference manual’s outdated software version or claim a new qualified release when changing the document edition. ATAK retains its existing two-page front-matter PDF.

Assembly supports one base body and one appendix; nested derived publications and appendices with their own front matter are rejected. Use `origin: authored` for an editorial adaptation without a frozen import baseline. Preserve original source and review evidence. Build all outputs and run checks/tests after shared assembly changes. Restart `--watch` after changing publication metadata or composition.

## Widescreen briefing decks

Use `layout: slides`, `theme: slides.css` and the `slide` page profile for a slide publication. Set `pageSize` in points or inches, for example `{ "width": "960pt", "height": "540pt" }` for a 16:9 frame. Slides default to zero PDF margins and use an edition/page footer inside the slide. Existing guides retain Letter dimensions and their existing margins and running headers.

Keep each slide's content in Markdown, beginning with `<!-- page: stable-id | slide -->`. The existing `panel`, `columns`, `outcome` and `caption` blocks can serve as local layout hooks. Place slide-specific positions in the publication's `layout.css`. Assets remain editable or in their original screenshot format. Use `expectedPages` to guard the intended slide count and inspect the PDF after changing content, layout or order.

Every slide must include a `:::notes` block with presenter context and source references. Notes stay out of the slide PDF and slide preview; the build provides `presenter-notes.html` and `speaker-notes.json` beside the PDF. The preview links to those notes. Keep audience/distribution planning and detailed review findings in notes or the publication's review record when they are not part of the audience-facing story.

The renderer checks slide content against the declared frame, and `npm run check` verifies PDF dimensions, slide count, notes/order, assets, links and freshness. The capability deck demonstrates this format. Its PowerPoint prototypes remain outside the repository; the build uses the existing Markdown/HTML/PDF toolchain without a presentation-service dependency.


## Preserved finished artifacts

Use `status: preserved` and `origin: supplied` in `publications.json` for a completed file retained in its original format. Keep the PDF or PowerPoint together with a README and `document.json` under its publication folder. Record `title`, `source`, `output` (a filename), `sha256`, original filename, received date, and supplied completion status. Record any actual review/approval separately; importing a file is not approval. The current PDF also records `pages`; the PowerPoint records `slides`.

`npm run build -- <id>` and `npm run build -- all` copy preserved files unchanged into their ignored `dist/<group>/<order>-<id>/` folders. No conversion, restyling or PowerPoint-to-PDF export occurs. `npm run check` checks each source checksum and compares the distribution copy byte-for-byte; it also checks the preserved PDF page count. After intentionally replacing a supplied file, update its provenance and checksum. Preserved files do not support `--watch`.


## Publication groups

Published catalog entries have `group` and a positive integer `order`. The groups are `01-user-guides`, `02-training-material`, and `03-overviews-and-briefings`; positions must be unique within a group. Source components have no distribution position. `tools/catalog.mjs` supplies the ordering and output-path rule used by the list, builder, renderer and checker. Files are generated under `dist/<group>/<two-digit-order>-<publication-id>/`. Keep the README inventory in this order. Old output folders and retired editions are not deleted automatically.
