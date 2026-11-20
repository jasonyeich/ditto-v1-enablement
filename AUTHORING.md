# Authoring and layout

Each publication is independently editable and buildable. Start with its Markdown source and keep its images beside it. The build produces both an HTML preview and a PDF.

## Page topics

Begin each topic with a stable page marker. Keep its ID unchanged so contents links remain valid:

```md
<!-- page: dashboard | standard -->

# 1 Dashboard

Your text here.
```

Profiles available in the shared theme: `standard`, `compact`, `reference`, and `codepage`. Quick Reference uses its local `cards` profile; the training companions use `training`. A topic starts a new page. The builder checks page count, missing images, internal links, and horizontal overflow. It also checks topic height at the print content width. These checks supplement visual inspection.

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

Create a product/publication folder, `guide.md`, `assets/`, and `document.json`. Register it in `publications.json`. Only entries with status `pilot` build today. Copy a current manifest as the starting point, change its metadata, and give it a distinct output name. Use `expectedPages` as a deliberate layout guard; change it after reviewing an intentional pagination change.

No content reuse mechanism is imposed yet. Once real duplicate material emerges, extract shared content with an explicit ownership and versioning rule. Shared branding and publishing tools already have one home.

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

The two training documents retain their original Draft 05 references and rehearsal qualifications. A conversion does not approve a course for delivery. Future changes to activity content should be reviewed in both companions. If an intentional revision changes the 56-action Draft 05 baseline, update the companion-count guard after reviewing the new hierarchy.
