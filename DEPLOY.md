# Deploy SlackVault Docs

GitHub Actions are off in this repository (owner rule: every build and deploy runs locally). The site is served by
GitHub Pages from the `gh-pages` branch; `static/CNAME` sets `slackvault-docs.aoneahsan.com`.

## Build and check

```bash
yarn install --immutable
yarn typecheck
yarn build          # ends with `yarn seo:contract`, which fails the build on an SEO regression
yarn serve
```

Open the served site in the automation browser and check the home and a guide at 1440 and 390 wide. Verify facts
against the private product source.

## Publish

```bash
git fetch o gh-pages:refs/remotes/o/gh-pages
git worktree add --detach ~/Documents/01-code/temp/slackvault-docs o/gh-pages
rsync -a --delete --exclude .git build/ ~/Documents/01-code/temp/slackvault-docs/
cd ~/Documents/01-code/temp/slackvault-docs && git add -A . && git commit -m "Publish docs <commit>" && git push o HEAD:gh-pages
cd - && git worktree remove --force ~/Documents/01-code/temp/slackvault-docs
```

Never force-push. Then load `https://slackvault-docs.aoneahsan.com/`, `sitemap.xml`, `robots.txt` and `llms.txt`
over HTTPS and compare them with `build/`.
