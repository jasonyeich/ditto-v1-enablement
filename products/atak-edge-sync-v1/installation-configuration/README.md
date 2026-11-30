# ATAK Installation and Configuration Guide

This standalone edition renders the installation and configuration appendix of ATAK User Guide Review Draft 18. Edit the canonical material in [the User Guide](../user-guide/guide.md), beginning at the `installation` topic. No Markdown or screenshots are copied here.

The standalone output omits the User Guide opening pages and operating chapters. It retains the existing fourteen appendix topics, section numbering, screenshots and examples, with page numbers starting at 1 and an Installation and Configuration running header. The full ATAK User Guide continues to include the same appendix.

This is an additional distribution format of the existing review draft, not a new technical revision or approval. The User Guide’s existing review notes and pending acceptance still apply. Build with `npm run build -- atak-installation-configuration` or `npm run build -- all`.

## Build verification

30 November 2026: the standalone edition built as fourteen pages. Its rendered topic text and code examples match the canonical User Guide appendix exactly. Page numbering runs 1–14 with the standalone header. All pages were inspected in a rendered overview, with the first and last pages also inspected individually. Existing publication PDFs retained identical page text after the output-folder change. All fourteen outputs built, repository checks passed, and all nine publishing tests passed. This is build verification only; content acceptance remains pending.
