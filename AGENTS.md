# Maintaining the New Year planner

Read README.md first. This repository is the source of truth for the public planner. Work from the latest main, including when the request starts in a new Codex mobile session. Do not depend on a local computer or a previous chat.

## Standing publishing preference

For requested website changes, finish the edit, validate it, then publish to main in the same task when the environment and branch rules permit. GitHub Pages serves the docs directory on main. Push ordinary, focused commits. Never force-push, drop someone else's changes or bypass a required review. If the environment is PR-only, open the PR, merge it when authorized and allowed, or report the exact remaining step. A worktree edit, a commit on another branch and a successful production deploy are distinct states. Check the Pages run and live URL. Report the actual result.

Use GitHub tools or background commands. On Windows prefer PowerShell. Ask before controlling a desktop or using graphical automation. Do not use a scheduled sync, desktop folder watcher or a second source of truth.

## Keep the planner usable

- Keep the Russian New Year theme, Russian children's materials and English planning interface. The activities are for toddlers. Keep the matching pajamas under Whole trip. Keep ingredients and equipment under Cookie night.
- Preserve the localStorage key and all existing item IDs. Test shopping, packing, to-do lists, shared checkboxes, adding items, saving notes and restoring after a reload. Each browser keeps its own state.
- Use relative file paths under docs. Test at /newyear/ and at phone width. Keep the offline folder usable. No build step or secrets are needed.
- Keep the PDF, printable pages, previews and on-screen text consistent when changing their content. Verify form fields. Keep original blank public copies.
- Keep family data private. Never commit a real guest list, sizes, private notes, photos, contact information, rental address, booking details, tokens, personal paths or browser exports. Never turn private checklist data into public shared data without an explicit design decision.
- Check the staged diff and run `python tools/check_site.py` from the repository root before publishing. Update README.md if the file layout, workflow or editing instructions change.
