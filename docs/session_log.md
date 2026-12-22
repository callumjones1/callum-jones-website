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
