# McLatest

Static website for Marcos Barros.

## Publishing a poem or chronicle

The **Publish a poem or chronicle** GitHub Actions workflow adds a new entry to the website. Existing entries remain in the archive.

1. Sign in to GitHub with an account that has write access to this repository.
2. Open [Publish a poem or chronicle](../../actions/workflows/publish-entry.yml).
3. Select **Run workflow**. Choose the `main` branch.
4. Fill in the fields:
   - **Section:** choose `poems` or `chronicles`.
   - **Title:** the title displayed in the archive and on the page.
   - **Publication date:** a valid date in `YYYY-MM-DD` format, for example `2026-11-29`.
   - **Text:** the poem or story.
5. Select the green **Run workflow** button.

Open the new run in the Actions list to check its status. A green check means it completed successfully. The website may take a short time to reflect the update. Visit the relevant page and select the title from the archive menu.

The date is used for display and ordering. **It does not schedule publication:** the entry is published when the workflow runs, even if the date is in the future. The repository is public, so published content and workflow information may be publicly visible. Use line breaks as needed; the form is basic and has not been validated for every long or multiline text entry.

## Removing a poem or chronicle

The **Remove a poem or chronicle** workflow removes exactly one entry and then deploys the updated site.

1. Sign in to GitHub with write access and open [Remove a poem or chronicle](../../actions/workflows/remove-entry.yml).
2. Select **Run workflow** on `main`.
3. Choose the section, enter the **exact title** (including capitalization and punctuation) and the entry's date in `YYYY-MM-DD` format, then type `REMOVE` in the confirmation field.
4. Select **Run workflow**, then check the run for a green check mark and verify the archive.

The workflow stops without changing content if no entry or more than one entry matches the title and date, or if the confirmation is incorrect. If a removal is saved but deployment fails, run **Deploy website** to publish the saved change; do not re-run the removal form. Previous content remains recoverable from Git history. Dates in the archive appear as `DD/MM/YYYY`; enter them in the form as `YYYY-MM-DD`.

## How it works

The workflow runs `scripts/add-entry.cjs`, which validates the inputs and adds an entry to either `content/poems.json` or `content/chronicles.json`. It commits the updated file to `main` and deploys the site to GitHub Pages. The archive pages load the saved entries and display them by date, newest first. Existing entries are kept.

GitHub Pages should be configured to use **GitHub Actions** as its publishing source. The separate **Deploy website** workflow deploys the site when changes are pushed to `main`.

## Collaborators

The repository owner can invite collaborators through **Settings → Collaborators → Add people**. Each person should use their own GitHub account and accept the invitation. Running the publishing workflow requires write access, which also allows changes to repository files; grant it to trusted collaborators.

## Troubleshooting

- **No Run workflow button:** confirm you are signed in with write access and have selected the publishing workflow.
- **The run fails:** open it in Actions and expand the failed step to see the error. Check the date format and required fields.
- **The entry does not appear:** check that the workflow finished successfully and refresh the relevant page. Confirm that the intended section was selected.
- **The entry was saved but deployment failed:** inspect the failed step before retrying. Running the publishing form again adds another entry; it can create a duplicate. Once the cause is fixed, use the **Deploy website** workflow to deploy the saved content.
