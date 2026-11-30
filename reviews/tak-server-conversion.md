# TAK Server conversion verification

Verified 20 November 2026. Source: Ditto_TAK_Server_Installation_and_Configuration_Guide_Draft_03 (1).docx. SHA-256: `009d655cabf7201b2cfe9edec208a3578f4f571ee323ed6487fbfdfc7c472eee`. This is byte-identical to the earlier Draft_03 source used for the Markdown trial; that editable conversion was integrated into the shared publishing tools.

All fourteen body pages are editable Markdown. Verification accounts for 247 source prose/table blocks, 17 literal code blocks, 33 ordered procedure steps, and five source diagram text blocks. The five body tables and contents table remain editable. The connection diagram is editable SVG; its labels and arrows were checked against the source. Running furniture is metadata, contents page numbers are generated, and no body page is flattened to an image. All fourteen rendered pages were visually inspected.

Contents entries and five body page references use stable topic IDs and generated page numbers. All thirteen linked PDF topic destinations match their expected pages. The two YAML fragments export in order to one `examples/single-mesh.yaml`; its bytes match the source code blocks and it parses as one mesh with the expected configuration structure. Commands remain literal source content and were not executed.

All six publications build and pass the frozen import audit. The five existing publications’ HTML previews are byte-identical after the example-export change. Build checks cover expected pagination, topic height, horizontal overflow, assets, internal links, and page references.

Editorial review remains pending: the Draft 03 source filename contains a Draft 02 footer, and Network Access and Service Environment both use section number 5. Both are preserved. The original source baseline (plugin main `31358ac15fd1fbf1396d8aa1266e774b27e90d48`, inspected 17 November 2026), release checks, compatibility questions, and live acceptance caveats remain intact. This conversion does not establish installation success, current technical correctness, or customer release approval. Human content/visual approval and live release testing remain pending.
