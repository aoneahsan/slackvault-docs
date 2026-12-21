# SlackVault public docs

**Last Updated:** 2026-12-03

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 (.nvmrc), packages latest supported — 2026-12-03

**Last context pass:** 2026-10-21. **Next routine context pass:** 2026-11-20. The workspace tracker at `01-code/docs/tracking/project-context-budget-tracker.json` is the fleet record. A new tree, hard cap breach, or proven stale instruction may justify an earlier review.

Keep this file and its `CLAUDE.md` mirror synchronized. Read only the guide pair for the surface being changed, plus the product root and workspace guides. Use Yarn for local packages. Never install or copy an owner-created client package into this owner project. Real `.env` values and secrets stay local or under `~/.secrets/`; private Git visibility is not a secrets boundary. Historical tracked `.env` files require credential review. Do not deploy the legacy Firebase backend while the owner prepares a Supabase redevelopment.

## Repository and deployment

This separate public `aoneahsan/slackvault-docs` `main` repository contains the Docusaurus site. The product source is the sibling `../slackvault/`, not an old `projects/slackvault` checkout. There are no GitHub Actions (owner's house rule): build locally with `yarn install --immutable && yarn build` and publish `build/` to the `gh-pages` branch by hand; `static/CNAME` pins `slackvault-docs.aoneahsan.com`. Build and inspect locally in a controlled browser before pushing. Do not commit secrets or deploy this docs site to Firebase.

## Commands

`yarn install --immutable && yarn typecheck && yarn build`; `yarn serve` previews the built site on registered port 5965. On 2026-12-03, immutable install, typecheck, zero-warning Docusaurus build, production audit and controlled Chrome rendering of home, introduction and browser-extension guide at 1440/390 passed. Node 26.14 and Yarn 4.19 are current; upstream Docusaurus/Algolia peer metadata warnings are recorded in `docs/PACKAGES.md`. Current docs content describes the legacy Firebase architecture; do not silently rewrite product claims for the later Supabase rebuild.

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
