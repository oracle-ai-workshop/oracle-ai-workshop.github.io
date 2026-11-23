# Oracle AI workshop publishing

Shared GitHub Pages repository for Oracle AI workshops.

- Index: https://oracle-ai-workshop.github.io/
- Existing workshop: https://oracle-ai-workshop.github.io/fusion-cloud-ai-adoption/
- New workshop: https://oracle-ai-workshop.github.io/new-fusion-cloud-adoption/

The existing workshop remains in its separate `fusion-cloud-ai-adoption` repository and is not built, copied over, or deployed by this repository. Its project URL keeps working alongside this account site.

`new-fusion-cloud-adoption/` was copied from the existing workshop at commit `0d414dfaeb8cbd423479ea4cc81b5a98f4ef221a`. Its workshop title, content, assets, credentials UI and PDF layout are initially unchanged. Future edits to this folder affect only the new URL.

## Build and preview

Run `npm ci`, install Chromium with `npx playwright install chromium`, then run `npm run build`. The build discovers workshop folders containing `scripts/build-workbook.cjs`, generates each folder's digital workbook, and stages the index plus runtime files in `_site/`.

Preview with `python3 -m http.server 4176 --bind 127.0.0.1 --directory _site`. Open `http://127.0.0.1:4176/new-fusion-cloud-adoption/`. The index's current-workshop link points to the separate live project path, which is not served by this local preview.

## Publishing and adding workshops

GitHub Pages must use GitHub Actions as its publishing source. Every push to `main` builds all workshop folders and uploads one Pages artifact. Artifact names include the workflow attempt number to avoid duplicate-artifact deployment failures.

For another workshop, add a self-contained folder with its own `index.html`, assets and `scripts/build-workbook.cjs`, then add an index link. Folder names become URL paths. Keep `fusion-cloud-ai-adoption/` reserved for the existing project site until a separate migration is explicitly approved.

Source and development metadata remain in Git; the deployment stages only the index, workshop runtime resources and generated PDFs. Generated PDFs and `_site/` are ignored by Git.
