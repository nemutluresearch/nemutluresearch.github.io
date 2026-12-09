# NEMERIQ website — update package

This package contains the homepage and a new bilingual Researchers & Students directory.

## Files
- `index.html` — homepage (English first, Turkish toggle)
- `team.html` — Researchers & Students page
- `team-data.js` — profile information displayed on the team page
- `styles.css` — shared website styling
- `logo.svg` — site favicon

## Publish on GitHub Pages
1. Extract this ZIP on your computer.
2. In your GitHub repository, open **Settings → General**.
3. Under **Repository name**, change `nemeriq.github.io` to `nemutluresearch.github.io`, then click **Rename**.
4. Return to the repository **Code** tab. Upload all website files from this package to the repository's top-level folder (the root), replacing the old `index.html` and `logo.svg` if prompted.
5. Click **Commit changes**.
6. Open **Settings → Pages** and confirm publishing from `main` and `/(root)`.
7. The user-site address should be `https://nemutluresearch.github.io/`. GitHub Pages may take several minutes to publish.

GitHub requires a user-site repository to be named exactly `<GitHub-username>.github.io`. The account username here is `nemutluresearch`.

## Add researchers and students
Open `team-data.js`. Add a profile object to either the `researchers` or `students` array. Each profile can include:
- `name`
- `role` (English and Turkish)
- `affiliation` (English and Turkish)
- `bio` (English and Turkish)
- `interests` (English and Turkish labels)
- `links` (Google Scholar, ORCID, LinkedIn, personal website, etc.)

The page is designed to show the founder profile already entered and an empty-state message for the student section until student information is added. Send the names and details when ready, and the profiles can be added for you.

## Notes
- The public contact email has intentionally not been added yet; add only the address you want to publish.
- The site is an independent academic research initiative and is not an official university website.
