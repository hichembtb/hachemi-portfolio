---
name: portfolio-workflow
description: Git and release preparation for this portfolio - branching, pre-commit checks, commits, pushing and Pull Requests. Use when starting a task that will change files, or when asked to commit, push or open a PR.
---

# Portfolio workflow

1. `git status` and `git branch --show-current`. Leave existing uncommitted changes alone; ask if they overlap the task.
2. On `main`, create `feat/<topic>` or `fix/<topic>` before editing (unless the user says not to branch).
3. Before committing: `npm run build`, `npm run lint`, `npx tsc --noEmit`. Report failures, separating new ones from pre-existing ones.
4. Review `git diff`; stage only files belonging to the task.
5. Commit when asked, with a focused conventional message (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
6. Push and open a PR into `main` only when asked. Describe the change, checks run and anything unverified.

Never merge, deploy, force-push or delete branches. Merging to `main` may trigger a Netlify deploy, so it is the user's call.
