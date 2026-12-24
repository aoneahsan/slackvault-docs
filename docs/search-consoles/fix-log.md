# Search-console fix log: slackvault-docs.aoneahsan.com

Newest first. One section per issue. The daily audit retests from the Retest block and closes the issue once
Search Console confirms it. Indexing itself is Google's to report; nothing here says "indexed".

## Lighter first load · 2026-12-23

Status: live, gh-pages 060a1d36 (main f631bae); 15 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 500,585 to 399,645 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1. The links that said only “Read more” on the docs home now name the page they open.

## 2026-12-20 — projects-finalization-record#2: the home-page check

Status: live since 2026-12-20, commit `8a2dcee`, gh-pages `3252835e`. Seen at 1440 and 390; live pages match the build; IndexNow 200.

The vendored roster's `source` line no longer names a private repository (`src/data/ecosystem.json`).

## 2026-12-20 — "Moving to SlackVault" guides: rival facts checked again

Status: live since 2026-12-20, commit `29bc25c`, gh-pages `b0a0f1e3`. Rendered at 1440 and 390; live pages match the build; IndexNow 200.

**Why.** The rival prices and features on these guides were last read on 2026-11-07, past the 30-day limit.

**Fix.** `src/data/compare-facts.json` now carries the facts read on 2026-12-20 for 11 of the 13 rivals: Pumble's paid prices, Zulip's two self-hosted paid plans, SysCloud's new starting price and its private-channel and search rows, Rocket.Chat's 50-user Starter and new plan names, SpinBackup's direct-message and thread rows, ProBackup's new page address and storage tiers. `docs/compare/syscloud.md` no longer says its exports are CSV, which its page stopped stating, and gives the 100-license minimum as its page words it. Backupery's site did not open, so its two guides keep the 7 November 2026 facts and say so above the table.

**Retest.** Open `/compare/pumble`: three paid prices and "Last checked December 20, 2026". Open `/compare/backupery-for-slack`: the line about 7 November 2026 sits above the table. The index keeps "Last checked November 7, 2026", the oldest rival date, until Backupery is read again.

**Live proof.** See the status line.

## 2026-12-19 — "More from Zaions" in the owner's order

The vendored roster follows the owner's order of 2026-12-19 (`projects-finalization-record` commit `18807c9`). The band before the footer shows every product with a `mainOrder`, lowest number first, without this host's own product. `/ecosystem` shows every product, main ones first, then the rest by id. aoneahsan.com (button "Visit aoneahsan.com") joined the list with a line written for this site.

The build's contract counts the band's followed product links, so a short or missing band stops the build. Retest: open the home page without scripts and compare the band with the roster's `mainOrder`.

## 2026-12-19 — aoneahsan/slackvault-docs#1 (raise indexing odds, part 3): link to the aoneahsan.com project page

**Why.** The search audit's "raise indexing odds" box asks that product, docs and the aoneahsan.com project page link each other both ways with descriptive anchors. The project page (`https://aoneahsan.com/projects/com.aoneahsan.slackvault`, 200) had no link back from the docs.

**Fix.** Footer column "Built by Ahsan Mahmood": "The SlackVault project page" (`docusaurus.config.ts:282`), so every page carries it, do-follow.

**Contract.** `plugins/seo-contract.ts:25`, `:109` (chained after the build) requires the href on every page; the existing link-law check fails it if it is ever nofollow. Removing it from `build/index.html` fails ("index.html: no link to the SlackVault project page", exit 1); restored, "seo-contract: build/ passes".

**Live proof.** live 2026-12-20 (gh-pages).

## More from Zaions: lines from this site's own angle · 2026-12-18

Status: live-verified 2026-12-18 (gh-pages, below).

| Box | What was wrong (evidence) | Root fix | Check | Live proof |
|---|---|---|---|---|
| projects-finalization-record#2 (B), ecosystem law: each host describes each product from its own angle | A cross-host audit of the "More from Zaions" lines (11 hosts, 263 lines) found 171 near-paraphrase pairs: five marketing sites summarised the same roster facts in nearly the same words | `src/data/ecosystem.ts`: the Capacitor Auth Manager line rewritten | every line compared with every other host's line for the same product (sequence ratio under 0.7, different first four words); 0 pairs left across the 11 hosts | live page matches the build; IndexNow sent |

Owner wording behind it: *"instead of repeating one same text … we write it from scratch in a different angle"* (rules-detail/ecosystem-showcase.md).

## slackvault-docs#1 + projects-finalization-record#2 (A, B): URL-level indexing, AEO and feed · 2026-12-18 · commit `1ee2fc5` · GitHub Pages `gh-pages` `250b0e9`

Status: **live-verified, google-pending**

Live proof 2026-12-18 (main session): `/`, `/intro/`, `/faq/`, `/ecosystem/`, `/sitemap/`, `/feed/`, `/feed.xml`, `/sitemap.xml`, `/llms.txt` are 200 and byte-identical to `build/`; `/intro` 301s to `/intro/`; an unknown path is 404. Rendered locally at 1440 and 390. IndexNow 200 for `/`, `/faq/`, `/ecosystem/`, `/feed/`, `/sitemap/`. FEED-4 (live feed check) done.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract test | Live proof |
|---|---|---|---|---|---|
| URL form | SA-P26 | `trailingSlash: false` on GitHub Pages; canonicals slashless, files `x.html` | `docusaurus.config.ts` `trailingSlash: true`; slashed URLs in `static/llms.txt`, `src/data/platforms.ts` | config check; canonical = `<route>/` and file is `<route>/index.html` | live 2026-12-20 |
| 1 Home not indexed / (A) docs home | AI-05 | 255 visible words (live, 2026-12-18), a speed claim we cannot back | `src/data/home.ts` read by `src/pages/index.tsx`: 183-word intro, Start here (5), Popular guides (10), FAQ (5) + FAQPage, product/pricing/download links, last updated | `homeProblems` (500+ words, FAQ visible, links, date), `hiddenHomeProblems` | live 2026-12-20 |
| 5 FAQ without FAQPage | AI-05 | `/faq/` had none | `plugins/site-pages.ts` `faqJsonLd` (built from `docs/faq.md` itself) | `faqProblems` (one question per visible `###`) | live 2026-12-20 |
| FEED-1, FEED-2, FEED-3 | SA-P10 | No feed | `plugins/site-pages.ts` (`/feed.xml`, dated by each page's last change, newest first, 50 max), head alternate in `docusaurus.config.ts`, `static/robots.txt` Sitemap line; `/feed` and `/sitemap` pages | `feedProblems`, robots check | live 2026-12-20 |
| (B) More from Zaions + /ecosystem | SA-P22 | Links to 2 of our hosts | `src/theme/Footer/index.tsx` wrapper with `src/components/ecosystem/EcosystemShowcase.tsx`; `src/pages/ecosystem.tsx`; `src/data/ecosystem.ts` + vendored `ecosystem.json` | `pageProblems` (8+ of our products on every page) | live 2026-12-20 |
| (B) Footer: product home, /pricing, download | SA-P22 | Footer had Features and Install only | `docusaurus.config.ts` footer Product column | `homeProblems` links | live 2026-12-20 |
| Publisher graph | SA-P20 | Three blocks; the Organization was named after a person; SVG social card | `docusaurus.config.ts` `PUBLISHER_GRAPH`; `static/img/social-card.png` | `pageProblems` | live 2026-12-20 |
| Link law | SA-P24 | Markdown links to third parties were followed | `plugins/linkPolicy.ts`, `src/theme/MDXComponents.tsx` | `linkLawProblems` | live 2026-12-20 |
| 404 | SA-P11 | `404.html` said `index, follow` with canonical `/404.html/` | `plugins/site-pages.ts` `asNotFoundPage` | 404 check | live 2026-12-20 |
| Unverified claims | AI-07 | "often faster than Slack's own search" (home, FAQ, search guide); search covers 50 recent results | `docs/faq.md`, `docs/guides/search-and-export.md`, home rewrite | n/a | live 2026-12-20 |
| 4 other pages | SA-P32 | thin links | each now linked from 40 pages (home sections, sidebar, footer) | n/a | live 2026-12-20 |

Overruled by owner law: box 3 (noindex the white-label pages) → kept indexable and in the sitemap (owner decision
2026-11-27, link law); they describe SlackVault's own licence, not a fleet template.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| 2 /compare pages | Rival facts last checked 2026-11-07, past the 30-day ceiling; needs sourced research | agent (main session) | `/comparison-hub` refresh |
| FEED-4 | Live check after deploy | main session | `curl -sI …/feed.xml`, W3C validator |
| Ecosystem detail pages | Need `ecosystem/angles.json` entries (record repo) | agent + record repo | add angles, then pages |
| Build warning "Cannot infer the update date … not tracked by git" | The new pages are uncommitted; it clears once they are committed | main session | rebuild after commit, confirm zero warnings |
| Deploy, live proof, IndexNow | main session | main session | publish `build/` to `gh-pages`, Retest, IndexNow |

### Retest

```
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://slackvault-docs.aoneahsan.com/intro   # 301 → /intro/
curl -s https://slackvault-docs.aoneahsan.com/ | grep -o '<link[^>]*canonical[^>]*>'                 # …com/
curl -s https://slackvault-docs.aoneahsan.com/faq/ | grep -c '"FAQPage"'                            # 1
curl -sI https://slackvault-docs.aoneahsan.com/feed.xml | grep -i content-type
curl -s https://slackvault-docs.aoneahsan.com/ | grep -c 'More from Zaions'
yarn build    # ends with "seo-contract: build/ passes"
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 40 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 41 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 40 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 40 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
