# WinTAK combined edition

This output assembles `../user-guide/guide.md` and `../installation-configuration/guide.md` through `document.json`. Edit those canonical publications, their metadata and their local assets. Do not copy their body into this folder.

Build with `npm run build -- wintak-user-guide-with-appendix`. Generated PDF, preview, page map and reports are in `dist/01-user-guides/06-wintak-user-guide-with-appendix/` at the repository root. Appendix anchors, image paths and page references are qualified during assembly; the final PDF uses continuous page numbers and an Appendix A running header.

The combined edition is a distribution option, not a separate content approval. Both source publications still require review and release validation.
