# Initial publication checks

- Source: `oracle-ai-workshop/fusion-cloud-ai-adoption` at `0d414dfaeb8cbd423479ea4cc81b5a98f4ef221a`.
- Copied 493 tracked files; all 492 files other than the copy's publication README match the original bytes. The original repository remains clean and unchanged.
- The original workflow was replaced by one shared root workflow. Its build discovers workshop folders, generates their PDFs and stages only runtime files. The existing `fusion-cloud-ai-adoption/` path is never staged by this repository.
- Local build passed: 485 workshop runtime files staged, all equal to the copied source/generated output. The original source validator passed before copying.
- The new URL prefix loads all 50 pages, the cover's images, styles and scripts. Next navigates to slide 2 within the new prefix; a direct slide 50 URL works and contains all five copyable prompt blocks.
- The actual Download Workbook button downloaded the generated PDF byte-for-byte. The 63-page Letter portrait PDF matches the original booklet's instructional text, with nonempty pages and unchanged layout rules.
- Existing workshop live HTML and remote commit were recorded before shared-site publication for a final unchanged check.

Evidence is stored in the parent workspace at `verification_upd/shared-publishing/` and is not published by this repository. New workshop content has not been edited in this initial copy. External demo logins were not tested.
