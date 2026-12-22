<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Session log

This project is edited from two computers, and a scheduled GitHub job also commits to `main`.

- At the start of a session, before editing: run `git status`, then `git pull --ff-only`, then read the latest entries in `docs/session_log.md`. If there is uncommitted work or the pull fails, stop and tell the user.
- At the end of a piece of work: add an entry at the top of the log in `docs/session_log.md`, using its template, and include it in the same commit as the work.
- Keep the running to-do list in `docs/todo.md` up to date: read it at the start of a session, add anything left open or due later, and tick off what gets done.
- When a piece of work is finished and lint and build pass, commit and push it to `main` without asking (Callum's standing instruction, 2026-12-23). Every push deploys the live site, so check it went live and say what was published.
