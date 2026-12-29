# Session log

A record of changes across computers and sessions. Newest entry first.

## Routine

**Start of session**
1. `git status`: deal with any uncommitted work first.
2. `git pull --ff-only`: if this fails, the two computers have diverged. Stop and sort that out before editing.
3. Read the latest entries below.

**End of session**
1. Add an entry at the top of the log.
2. Commit the entry with the work it describes, then `git push`. Unpushed work is invisible to the other computer.

**Keep in mind**
- Every push to `main` deploys the live site (`.github/workflows/deploy.yml`).
- GitHub also commits to `main` by itself: `update-publications.yml` runs around the 2nd and 16th of each month and can change `data/publications.json` and `data/publications-review.json`. Pull before editing those files.

## Entry template

```
### YYYY-MM-DD, computer name
- **Changed:**
- **Unfinished / next:**
- **Watch out for:** (local-only files, uncommitted work, decisions made)
```

## Log

### 2026-12-29, Callum's Windows PC (9): co-authors' articles added to the news coverage
- **Changed:** Callum expected more coverage, so "Research cited in the news" now includes articles by co-authors (six added). Reprints are mentioned in the entry and not listed separately. Women's Agenda and CommsRoom added to Print coverage, and Phys.org noted on the MSN entry.
- **Unfinished / next:** Callum to send Altmetric pages for other papers, if wanted.
- **Watch out for:** This replaces the earlier decision to leave out co-authors' articles. The Conversation's article on Louis Theroux (March 2026) is on Altmetric's list but does not link to the study, so it is left out.

### 2026-12-29, Callum's Windows PC (8): more news coverage
- **Changed:** Checked the Altmetric pages for the visual humour chapter, the tradwife paper and "White Warriors and Weak Women". Added one article citing the tradwife paper, and a Global Voices article that discusses Callum's rallies commentary. Each entry under "Research cited in the news" now says which study it cites.
- **Unfinished / next:** Two stories Altmetric lists without links. See `docs/todo.md`.
- **Watch out for:** Articles by co-authors, reprints and translations are left out on purpose.

### 2026-12-29, Callum's Windows PC (7): research cited in the news
- **Changed:** The Media page has a "Research cited in the news" section: five articles by other writers that cite *Beyond the Clickbait*, found on its Altmetric page and each checked. A section in `data/media.json` can now have a `note` under its heading.
- **Unfinished / next:** Callum to send Altmetric pages for other papers, if wanted.
- **Watch out for:** Altmetric's robots.txt bars automated tools from its details pages and its API needs a key, so this is done by hand. Most of the 83 stories it lists are reprints of articles by co-authors, which were left out.

### 2026-12-29, Callum's Windows PC (6): structured data for Google
- **Changed:** The homepage and About page carry hidden structured data naming Callum and linking his profiles (`components/PersonSchema.js`), to help Google's knowledge panel. The homepage's browser tab title now includes the role and Deakin University.
- **Unfinished / next:** The steps only Callum can do are in `docs/todo.md`.
- **Watch out for:** Only list profiles in `data/site.json` that load. The Scholar link on ORCID was dead when checked.

### 2026-12-29, Callum's Windows PC (5): topics on phones
- **Changed:** On phones, the topic dropdown on Publications is now a menu (`TopicMenu` in `components/PublicationList.js`): tap a topic to filter, or the arrow beside it to see its subtopics. The homepage topic buttons and the topic list on computers are unchanged.
- **Unfinished / next:** Callum to check it on a phone.
- **Watch out for:** Nothing.

### 2026-12-29, Callum's Windows PC (4): house icon back in the header
- **Changed:** The header has the house icon again, at Callum's request. The CJ logo stays as the browser tab and phone home screen icon.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Nothing.

### 2026-12-29, Callum's Windows PC (3): site logo and funder logos
- **Changed:** The site has a logo, a white CJ on navy (chosen by Callum). It replaces the house icon in the header, and is the browser tab and phone home screen icon. Added Australian Institute of Criminology and Victorian Government logos, which show wherever those bodies are the venue.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** In `data/logos.json` the first match wins, so the Department of Justice must stay above the Australian Institute of Criminology (the Pathways venue names both).

### 2026-12-29, Callum's Windows PC (2): past projects on the homepage
- **Changed:** The homepage has a Past projects section below Recent research, filled from `past` in `data/projects.json`. It shares `components/HomeProjects.js` (was `CurrentProjects.js`) with Current projects.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Moving an entry from `current` to `past` moves it on the homepage too. All past projects are shown, in file order.

### 2026-12-29, Callum's Windows PC: daily citation updates from Windows
- **Changed:** `scripts/setup-daily-citations.ps1` does on Windows what the `.command` file does on a Mac, using Task Scheduler (9am, second try at 2pm, or once the PC is back on). Set up and running on this PC. Citation counts went from 839 to 848.
- **Also:** Google Scholar had refused (403) GitHub's last five daily checks, so this PC now does the job. The GitHub job stays as a backup.
- **Unfinished / next:** Nothing outstanding. Setting it up on the Mac as well is optional.
- **Watch out for:** It works in `%LOCALAPPDATA%\callumdjones-citations` (see `log.txt` there), not this folder, and pushes to `main`. Run the script with `-Remove` to turn it off. Run `npm ci` after pulling if packages have changed.

### 2026-12-29, Callum's MacBook Pro (2): visual politics topic
- **Changed:** "Far-right visual humour" is now "Far-right visual politics and humour" (id still `visual-humour`, so links work). Added "Environmental imagery, far-right ideologies..." and "Gendered Environmental Propaganda..." to it; both also stay under environmental politics.
- **Unfinished / next:** Callum to decide whether the tradwife imagery paper belongs there too.
- **Watch out for:** Not built locally (no Node on this Mac). GitHub did the build.

### 2026-12-29, Callum's MacBook Pro: folding topics
- **Changed:** On Publications, clicking the chosen topic again folds its subtopics away, and another click brings them back. The filter stays on.
- **Also:** Checked the Search Console "Page with redirect" and "Alternative page with proper canonical tag" notices. Both are expected (missing final slash, `www`/`http`, and `?theme=` links), so nothing to fix.
- **Unfinished / next:** Callum to check the topic list on the live site.
- **Watch out for:** Node is not installed on this Mac, so this was linted but not built locally. GitHub did the build.

### 2026-12-24, Callum's MacBook Pro (4): daily citation updates from a Mac
- **Changed:** `scripts/setup-daily-citations.command` schedules a daily citation update on a Mac (launchd), as Scholar sometimes blocks GitHub. The GitHub job stays as a backup. On Publications, the citation chart is above the topics, which are a plain list.
- **Unfinished / next:** Callum to double-click the file once.
- **Watch out for:** It works in `~/Library/Application Support/callumdjones-citations`, not this folder, and pushes to `main`. Add `remove` to turn it off.

### 2026-12-24, Callum's MacBook Pro (3): subthemes
- **Changed:** Themes can have subthemes (`parent` in `data/themes.json`, logic in `lib/themes.js`). Far right has Neo-Nazism (new), environmental politics and visual humour; Organised crime has outlaw motorcycle gangs, drug trafficking and ransomware. On Publications they open under their theme in a topic list, below the citation chart (one dropdown on phones). They are nested on the About page.
- **Also:** Refreshed the citation counts by hand (836 to 839).
- **Unfinished / next:** Callum to check which papers belong under Neo-Nazism.
- **Watch out for:** Existing `?theme=` links still work.

### 2026-12-24, Callum's MacBook Pro (2): theme tabs on the homepage
- **Changed:** Recent research on the homepage has tabs for three main themes, each showing the newest work on it, and an "All topics" link to Publications. Mark a theme `"homepage": true` in `data/themes.json` to give it a tab.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Nothing.

### 2026-12-24, Callum's MacBook Pro: sitemap
- **Changed:** Added `/sitemap.xml` (built from the pages in `app/`), `/robots.txt` pointing to it, and canonical addresses on every page.
- **Unfinished / next:** Nothing outstanding. Sitemap submitted in Google Search Console and read successfully.
- **Watch out for:** The site address is `url` in `data/site.json`.

### 2026-12-23, Callum's MacBook Pro (6): bio links to research themes
- **Changed:** Bio and short bio rewritten around the research themes, with links to the filtered publications list. Research interests on the About page come from `data/themes.json`; `"interest": false` leaves a theme out. "PhD" added after the name on the homepage (`postnominal` in `data/site.json`), and the name made smaller so it fits on one line.
- **Also:** Resume roles now link to the ransomware (Deakin) and Pathways (Flinders) projects. AVERT is listed without the Alfred Deakin Institute or Deakin, as it is moving to Griffith.
- **Themes:** "Climate and environment" is now "Far right and the environment" (id still `climate`). Added "Far-right visual humour" (`visual-humour`).
- **Unfinished / next:** Callum to check the new bio wording.
- **Watch out for:** Naming: "Callum D. Jones" at first mention and in name lists, then "Dr Jones", never "Callum" alone. Third person throughout, except the privacy page. Bio links use theme ids from `data/themes.json`. If an id changes, update `data/site.json` too.

### 2026-12-23, Callum's MacBook Pro (5): past project pages
- **Changed:** Added pages for the ransomware (`/projects/ransomware`) and Pathways to Radicalisation (`/projects/pathways`) projects. Ransomware details and grant number come from the published report; Pathways uses only the citation Callum gave. Homepage publication cards have a neutral grey backing (`--backing` in `app/globals.css`) instead of dark blue.
- **Unfinished / next:** More detail for Pathways. See `docs/todo.md`.
- **Watch out for:** Neither is Callum's own grant. Keep the full team on both.

### 2026-12-23, Callum's MacBook Pro (4): site search
- **Changed:** Search icon in the header opens a search box covering pages, projects, publications, commentary, presentations, media, resume and editorial roles. It runs in the browser from `/search.json`, built from the data files by `lib/search-index.js`.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** A new project page needs adding to `projectPages` in `lib/search-index.js` for its text to be searchable.

### 2026-12-23, Callum's MacBook Pro (3): theme filters, media enquiries, past project
- **Changed:** Publications page has theme buttons that filter the list; the choice is kept in the address (`?theme=manosphere`). They can also be sorted by citations (the default), year or title. Added the Pathways to Radicalisation report and the AIC ransomware study to Past Projects. Media page opens with a media enquiries box (topics in `data/site.json`, `mediaTopics`).
- **Also:** Publications show "Cited by" counts from Google Scholar, checked daily by `update-citations.yml`, which commits `data/citations.json` to `main`. Clicking a count opens that paper's citing works on Scholar; clicking the yearly counter beside the filters (total, h-index, i10-index, citations per year) opens a pop-up with totals, citations per year and most cited papers (`components/CitationPanel.js`). Scholar blocks embedding, so its own page cannot be shown.
- **Unfinished / next:** Callum to check the draft theme tags. See `docs/todo.md`.
- **Watch out for:** Pull before editing, as the daily job commits too. Scholar refused one of its first two runs (403). When that happens the old counts stay; it fails once they are 60 days old. Papers added by the automatic update need a theme added by hand.

### 2026-12-23, Callum's MacBook Pro (2): to-do list
- **Changed:** Added `docs/todo.md`, a running to-do list, and a rule in `AGENTS.md` to keep it current. The Associate Research Fellow role on the resume now links to the NIDG and OMCG projects. Descriptions in lists can now contain links. Homepage project cards show the funder's logo, like the publication cards. Added the Academy of the Social Sciences logo. NIPG page: added ethics approval, December 2026 (submitted 15 December, approval confirmed by Callum). Research themes added to the to-do list.
- **Unfinished / next:** See `docs/todo.md`.
- **Watch out for:** In descriptions, `*text*` now shows as italics and `[text](url)` as a link.

### 2026-12-23, Callum's MacBook Pro (2): header and resume links
- **Changed:** Removed the name beside the home icon on inner pages. The resume ends with links to Publications, Commentary and Media coverage, which open in new tabs. The two Arts degrees are one entry, without the thesis grade.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Nothing.

### 2026-12-23, Callum's MacBook Pro (2): resume grouped by employer
- **Changed:** Resume roles at the same employer (Deakin, Monash, Melbourne) are grouped under one heading and logo. NIDG dates corrected to December 2023 – June 2027. Added the Australian Research Council logo. `AGENTS.md` now says to commit and push finished work without asking.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** In `data/resume.json`, a grouped employer has `employer`, `year` (overall dates) and `roles`. Update the overall `year` by hand when adding a role.

### 2026-12-23, Callum's MacBook Pro (2): contact page and quieter project credits
- **Changed:** New page at `/contact`, last in the menu, showing just the email address. Homepage: Current projects now sits above Recent research, with simpler cards. Project pages: Callum's role is only in the side panel, and the "My role" section is gone.
- **Unfinished / next:** No contact form. The site is static, so a form would need an outside service.
- **Watch out for:** Nothing.

### 2026-12-23, Callum's MacBook Pro (2): project pages and homepage projects
- **Changed:** New pages for two grants Callum works on but does not hold: `/projects/omcg` and `/projects/nidg` (both current). Homepage has a Current projects section below the publications. Removed AVERT from Editorial & Peer Review; it stays on the resume and in the bio. New green AVERT logo replaces the transparent one. Removed Chad Whelan and Lewis Mitchell from the NIPG, as they are not on that grant.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** These are not Callum's grants. Keep the investigators and his role explicit wherever they appear. Only list outputs that came from the grant. NIDG is the team's name for the National Intelligence and Security Discovery Research Grant; the grant was extended to June 2027 (confirmed by Callum).

### 2026-12-23, Callum's MacBook Pro (2): journal covers, menu and phone photo
- **Changed:** Added the six missing journal covers (Conflict, Security & Development; Cultural Sociology; Information, Communication & Society; Media International Australia; Social Media + Society; Youth). Services is now Editorial & Peer Review, under the Research menu (address still `/services`). The phone headshot overlaps the light and dark bands again, at the smaller, centred size.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** The Youth cover matches on `Youth, 3(` in `data/covers.json`, because "Youth" alone would catch other titles. A new article in that journal needs its own volume added.

### 2026-12-23, Callum's MacBook Pro (2): resume, phone photo and PhD page
- **Changed:** Resume roles and dates updated from LinkedIn. Job title is now Research Fellow across the site (homepage, bio, footer). Services dates match. Homepage photo on phones is smaller, centred and level with the top of the blue banner, with the name centred below. New PhD page at `/projects/phd` (content in `data/phd.json`), linked from Past Projects and the resume; it shares its layout with the grant page.
- **Unfinished / next:** Callum plans to add more detail to the PhD page.
- **Watch out for:** The resume starts the NIPG role in Sep 2026 (from LinkedIn), while the grant itself started on 4 December 2026 (confirmed by Callum, grant page corrected).

### 2026-12-23, Callum's MacBook Pro (2): homepage photo on phones
- **Changed:** On phones the homepage photo now fills the width with equal margins, instead of a small photo pinned to the left. Tablet and desktop are unchanged.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Nothing.

### 2026-12-23, Callum's MacBook Pro (2): Cloudflare
- **Changed:** Moved DNS for callumdjones.com from Porkbun to Cloudflare (nameservers `carmelo` and `romina`). The domain is still registered at Porkbun, and the site is still hosted on GitHub Pages. The Cloudflare proxy is on for the main domain, with SSL/TLS mode Full. Added Cloudflare to the privacy page.
- **Unfinished / next:** `www` is still DNS only; switch it to Proxied to match (optional). Check in early March 2027 that GitHub's HTTPS certificate has renewed.
- **Watch out for:** Edit DNS in Cloudflare; changes in Porkbun's DNS records no longer have any effect. Keep the MX and SPF records, which run Porkbun email forwarding. While the proxy is on, GitHub may fail to renew its HTTPS certificate (current one expires 2027-03-22). If so, switch the proxy off briefly so it can renew. Email Address Obfuscation was left on; email links were tested and work.

### 2026-12-22, Callum's MacBook Pro (2): Research menu
- **Changed:** The Publications menu is now Research, containing Publications, Commentary and Presentations. Page headings and the overview page match.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** Page addresses were kept (`/publications`, `/publications/research`, `/publications/commentary`, `/presentations`) so existing links still work.

### 2026-12-22, Callum's MacBook Pro (2): visitor analytics
- **Changed:** Added PostHog (`instrumentation-client.js`, `data/analytics.json`, new dependency `posthog-js`), a privacy page at `/privacy` with an opt-out button, and a footer link to it. Tested locally with intercepted requests before going live.
- **Unfinished / next:** Check in PostHog (US region, project 836986) that live visits arrive with IP addresses and locations.
- **Watch out for:** Run `npm install` after pulling. Decisions: everyone is tracked from page load, with a notice and no consent banner; no session recordings. If what is collected changes, update the privacy page. Node is not installed on this computer.

### 2026-12-22, Callum's MacBook Pro (2)
- **Changed:** Created `docs/` and this log. Added instructions to `AGENTS.md` so Claude follows it each session. Starting point is commit `5e8fc26`, with this computer in sync with GitHub. For earlier changes, see `git log`.
- **Unfinished / next:** Nothing outstanding.
- **Watch out for:** The state of the other computer has not been checked. Run `git status` there for uncommitted or unpushed work before pulling.
