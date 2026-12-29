# callum-jones-website

Personal site for Callum D. Jones. Next.js static export, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Content: `data/*.json`
- Homepage "Recent research": the nine newest entries in `data/publications.json` by `date` (`YYYY-MM-DD` or `YYYY-MM`). Entries without a `date` are skipped. Its theme tabs are the themes marked `"homepage": true` in `data/themes.json`
- Publication themes: names and order are in `data/themes.json`; each entry in `data/publications.json` lists its theme ids in `themes`. A theme with a `parent` is a subtheme, and its papers also count towards the parent
- Site search: `lib/search-index.js` builds `/search.json` from the data files at build time, so new entries are searchable automatically
- New publications: `.github/workflows/update-publications.yml` runs `scripts/update-publications.mjs` on the 1st and 15th of each month. It adds confident matches to `data/publications.json`, redeploys, and opens a GitHub issue for doubtful ones. To run it by hand: Actions > Update publications > Run workflow. To stop something being added or flagged again, list its DOI in `data/publications-review.json`
- Citation counts: `.github/workflows/update-citations.yml` runs `scripts/update-citations.mjs` daily, reading the Google Scholar profile into `data/citations.json`. Scholar sometimes refuses GitHub's servers; the last counts then stay
- Grant page (`/projects/nipg`): edit `data/nipg.json`. Add progress to `updates` (`date`, `title`, `text`, optional `url`), newest first, and publications to `outputs`
- PhD page (`/projects/phd`): edit `data/phd.json`. Add paragraphs to `overview`, and related publications to `outputs`. All project pages share `components/ProjectPage.js`
- Other people's grants that Callum works on (`/projects/omcg`, `/projects/nidg`, `/projects/ransomware`, `/projects/pathways`): edit the matching file in `data/`. Keep the investigators clear. To add an output, put its `url` (or `title` if it has none) from `data/publications.json` in `publications`
- Project lists, and "Current projects" and "Past projects" on the homepage: `data/projects.json`. Move an entry from `current` to `past` and both update
- Organisation logos: `data/logos.json`, matched on an entry's `venue`; images go in `public/images/logos/`. Reports, submissions, podcasts and radio without a logo get an icon
- Journal covers: put the image in `public/images/covers/` and set it in `data/covers.json` (`match` is text found in the entry's `title` or `venue`; no image gives a lettered cover)
- Colours and type: tokens at the top of `app/globals.css`
- Menu: `lib/nav.js`
- Site logo (CJ): `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png` for browser tabs and phones. Change all three together. The header has a house icon instead
- Structured data for Google (who the site is about): `components/PersonSchema.js`, from `data/site.json`. Profiles elsewhere go in `links` (also shown in the footer) or `otherProfiles` (not shown)
- Headshot: `public/images/headshot.jpg`
- CV: put a PDF in `public/` and set `"pdf": "/file.pdf"` in `data/resume.json`
- Visitor analytics: PostHog, set in `data/analytics.json` and `instrumentation-client.js`. Runs only on the live domains in `siteHosts`, and only when `posthogToken` is set. Keep `app/privacy/page.js` in step with what is collected
- Custom domain: set it in the repo's Settings > Pages, then re-run the deploy workflow. The path prefix adjusts itself

```
npm install
npm run dev     # http://localhost:3000/
npm run build   # static output in out/
```
