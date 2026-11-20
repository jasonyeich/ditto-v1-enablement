# Training conversion verification

Verified 20 November 2026. Source chat: Create ATAK v1 training modules. Conversion verification is complete; user acceptance and delivery-build rehearsal remain pending.

| Check | Instructor Guide | Learner Workbook |
| --- | --- | --- |
| Source revision | Draft 05, working format 04 | Draft 05, working format 04 |
| PDF pages | 27 | 20 |
| Source text and table blocks | 523 | 357 |
| Extracted source visuals | 1 | 5 |
| Shared action IDs and titles | 56, matching workbook | 56, matching instructor |
| All PDF pages visually inspected | Passed | Passed |

Both complete Word body text streams match the rendered Markdown in original order after ignoring whitespace. All source table cells, captions, instruction/result paragraphs, and writing lines are accounted for. The dashboard crop was applied from the Word crop rectangle. Source screenshots and diagrams remain images; their internal labels require image editing.

The source SHA-256 values are:

- Instructor: `974bc5fb717024d36247af0e435777529a7a37615c6c7a3907ecf80e6cbcbe42`
- Learner: `1e7aab08dc95754d11b7c774e93e527201106f50b6dc6cf01448346efb4255fa`

Each publication has its own Markdown and manifest and can build alone. Shared tooling supports the training style without changing the manual theme. Page-count, overflow, source-asset, freshness, import-content, and companion-numbering checks pass. The table widths and explicit line breaks are retained. Automatic page numbering uses the generated document.

Review notes: the opening learning-outcome label is now clearly visible in the HTML/PDF panel; all original source text is retained. Layout is recreated with normal document flow rather than reproducing Word coordinates. Original references to Combined Guides Draft 14 are retained for a later editorial consistency review. No exercises were executed as part of conversion.

No human content/style acceptance or device-test evidence is inferred from these checks. No issue status or release approval has been changed.
