/**
 * The build-output SEO contract (SA-P01, P24, P26, P29, P30 and slackvault-docs#1, 2026-12-18). `yarn build` runs it
 * last (`yarn seo:contract`) on the files GitHub Pages will serve: a separate step, never a `postBuild` hook, because
 * Docusaurus runs those concurrently and another plugin's files may not exist yet.
 *
 * - `trailingSlash: true` and `onBrokenLinks: 'throw'` in the config; every page is `<route>/index.html`.
 * - Every page: one `<title>`, one description, one self-canonical in the slashed form, no `noindex` (the 404 page
 *   excepted); every JSON-LD block parses; the publisher graph (owner, Zaions, SlackVault with its offer) is there.
 * - Every page but /ecosystem carries "More from Zaions" linking at least 8 of our other products.
 * - The link law: our own links never `nofollow`, every third-party link `nofollow`.
 * - The sitemap lists exactly the canonicals, all slashed and all built.
 * - The home page: at least 500 words, its FAQ marked up as FAQPage and visible, links to the product, `/pricing` and
 *   the download page, and a last-updated date.
 * - `/feed.xml` is RSS 2.0 with a self link and dated items; robots.txt names the sitemap and the feed.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isOwnedDestination } from './linkPolicy.ts';

const SITE_URL = 'https://slackvault-docs.aoneahsan.com';
const PRODUCT_URL = 'https://slackvault.aoneahsan.com';
const NOT_PAGES = new Set(['404.html']);
/** SlackVault's page on the builder's portfolio, linked do-follow from the footer of every page. */
const PROJECT_PAGE_URL = 'https://aoneahsan.com/projects/com.aoneahsan.slackvault';
const HOME_MIN_WORDS = 500;

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full).split(path.sep).join('/')] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;

/** Text a crawler reads without JavaScript: no scripts, styles, SVG, `<noscript>` or head. */
export function visibleText(html: string): string {
  return html
    .replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, ' ')
    .replace(/<(script|style|svg|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The address GitHub Pages serves a built file at under `trailingSlash: true`. */
const urlOf = (file: string): string => `${SITE_URL}/${file.replace(/(^|\/)index\.html$/, '$1')}`;

/** Every absolute anchor, checked against the link law. */
export function linkLawProblems(html: string, file: string): string[] {
  const problems: string[] = [];
  for (const [tag] of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g)) {
    const href = (/href="([^"]+)"/.exec(tag)?.[1] ?? '').replace(/&amp;/g, '&');
    const rel = (/rel="([^"]*)"/.exec(tag)?.[1] ?? '').split(/\s+/);
    const blocked = rel.includes('nofollow') || rel.includes('ugc') || rel.includes('sponsored');
    if (isOwnedDestination(href) && blocked) problems.push(`${file}: our own link ${href} is nofollow`);
    if (!isOwnedDestination(href) && !rel.includes('nofollow')) problems.push(`${file}: third-party link ${href} lacks nofollow`);
  }
  return problems;
}

/**
 * Checks one built page.
 *
 * @param html - the page
 * @param file - its path in `build/`
 * @returns the problems and the canonical it names
 */
export function pageProblems(html: string, file: string): { problems: string[]; canonical: string } {
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name="description"/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/g)].map((m) => m[1] ?? '');
  if (titles !== 1) problems.push(`${file}: ${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${file}: ${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${file}: ${canonicals.length} canonicals`);
  const canonical = canonicals[0] ?? '';
  if (canonicals.length === 1 && canonical !== urlOf(file)) problems.push(`${file}: canonical ${canonical} is not ${urlOf(file)}`);
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) problems.push(`${file}: noindex on a public page`);
  if (!file.endsWith('index.html')) problems.push(`${file}: a page outside <route>/index.html is a 404 at its slashed address`);

  const blocks: string[] = [];
  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      blocks.push(JSON.stringify(JSON.parse(json ?? '')));
    } catch {
      problems.push(`${file}: a JSON-LD block does not parse`);
    }
  }
  const graph = blocks.join('');
  if (!graph.includes('"@id":"https://aoneahsan.com/#person"')) problems.push(`${file}: no Person https://aoneahsan.com/#person`);
  if (!graph.includes('"name":"Zaions"')) problems.push(`${file}: no Zaions Organization`);
  if (!/"@type":"SoftwareApplication"[^]*?"price":"0"/.test(graph)) problems.push(`${file}: no SoftwareApplication with its offer`);
  if (graph.includes('SearchAction')) problems.push(`${file}: a SearchAction, and the site has no search route`);

  if (file !== 'ecosystem/index.html') {
    const hosts = new Set(
      [...html.matchAll(/href="https:\/\/((?:[a-z0-9-]+\.)*(?:aoneahsan|zaions)\.com|trizlink\.com|github\.com\/aoneahsan\/[a-z0-9-]+|www\.npmjs\.com\/package\/[a-z0-9-]+)/g)]
        .map((m) => m[1] ?? '')
        .filter((host) => !host.startsWith('slackvault') && host !== 'aoneahsan.com'),
    );
    if (!html.includes('More from Zaions') || hosts.size < 8) problems.push(`${file}: More from Zaions links ${hosts.size} of our other products (needs 8)`);
  }
  // Search-audit "raise indexing odds", part 3: every page links the aoneahsan.com project page.
  if (!html.includes(`href="${PROJECT_PAGE_URL}"`) && !html.includes(`href=${PROJECT_PAGE_URL}`)) problems.push(`${file}: no link to the SlackVault project page`);
  problems.push(...linkLawProblems(html, file));
  return { problems, canonical };
}

/** Attributes or styles that keep an element's words from people while a crawler still reads them. */
const HIDING = /(?:^|\s)(?:hidden|inert)(?=[\s=>]|$)|aria-hidden="true"|display:\s*none|visibility:\s*hidden|opacity:\s*0(?![.\d])|content-visibility:\s*hidden/i;
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/**
 * Owner rule 2026-12-18: every word on the home page is visible to people, never only to crawlers. The `<main>` that
 * carries the home's words must not sit in `<noscript>`, `<template>` or any element that is hidden, inert,
 * aria-hidden or styled away, and no stylesheet in the page may hide that element or an ancestor of it.
 *
 * @param html - the built home page
 * @param file - its name, for the message
 * @returns the problems found
 */
export function hiddenHomeProblems(html: string, file: string): string[] {
  const problems: string[] = [];
  const bodyStart = html.search(/<body[\s>]/i);
  const mainAt = html.indexOf('<main', bodyStart);
  if (bodyStart < 0 || mainAt < 0) return [`${file}: no <main> in the body`];
  const open: { name: string; tag: string }[] = [];
  for (const [tag, closing, name] of html.slice(bodyStart, mainAt).matchAll(/<(\/?)([a-zA-Z][\w-]*)\b[^>]*>/g)) {
    const lower = (name ?? '').toLowerCase();
    if (closing) {
      const at = open.map((entry) => entry.name).lastIndexOf(lower);
      if (at >= 0) open.length = at;
    } else if (!VOID_TAGS.has(lower) && !tag.endsWith('/>')) {
      open.push({ name: lower, tag });
    }
  }
  const mainTag = /<main\b[^>]*>/.exec(html.slice(mainAt))?.[0] ?? '<main>';
  const chain = [...open, { name: 'main', tag: mainTag }];
  for (const { name, tag } of chain) {
    if (name === 'noscript' || name === 'template') problems.push(`${file}: the home's <main> sits inside <${name}>`);
    if (HIDING.test(tag.replace(/^<[\w-]+/, ' ').replace(/>$/, ' '))) problems.push(`${file}: the home's words sit in a hidden or inert element: ${tag.slice(0, 80)}`);
  }
  const names = new Set(['html', 'body', 'main', ...chain.flatMap(({ tag }) => {
    const id = /\sid="([^"]+)"/.exec(tag)?.[1];
    const classes = /\sclass="([^"]+)"/.exec(tag)?.[1]?.split(/\s+/) ?? [];
    return [...(id ? [`#${id}`] : []), ...classes.map((name) => `.${name}`)];
  })]);
  for (const [, css] of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
    for (const [, selectors, body] of (css ?? '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      if (!HIDING.test(body ?? '')) continue;
      for (const selector of (selectors ?? '').split(',').map((part) => part.trim())) {
        if (names.has(selector.split(/\s+/).pop() ?? '')) problems.push(`${file}: a stylesheet hides the home's words: ${selector}{${body}}`);
      }
    }
  }
  return problems;
}

/** The docs home's own promises (projects-finalization-record#2, docs-home standard). */
export function homeProblems(html: string): string[] {
  const problems: string[] = hiddenHomeProblems(html, 'index.html');
  const text = visibleText(html);
  const words = text.split(' ').filter(Boolean).length;
  if (words < HOME_MIN_WORDS) problems.push(`index.html: ${words} visible words, needs ${HOME_MIN_WORDS}`);
  if (!html.includes('"@type":"FAQPage"')) problems.push('index.html: no FAQPage JSON-LD');
  for (const [, question] of html.matchAll(/"@type":"Question","name":"([^"]+)"/g)) {
    if (!text.includes(question ?? '')) problems.push(`index.html: FAQ "${question}" is marked up but not visible`);
  }
  for (const href of [`${PRODUCT_URL}/`, `${PRODUCT_URL}/pricing`, `${PRODUCT_URL}/install`]) {
    if (!html.includes(`href="${href}"`)) problems.push(`index.html: no link to ${href}`);
  }
  if (!/<time datetime="\d{4}-\d{2}-\d{2}"/.test(html)) problems.push('index.html: no last-updated date');
  if (count(html, /href="\/(getting-started|guides|reference|compare|white-label|faq)[^"]*"/g) < 12) problems.push('index.html: fewer than 12 links into the guides');
  return problems;
}

/** The FAQ page: its visible questions marked up as FAQPage, every one of them and only those (box 5). */
export function faqProblems(html: string): string[] {
  const text = visibleText(html);
  const questions = [...html.matchAll(/"@type":"Question","name":"([^"]+)"/g)].map((m) => m[1] ?? '');
  const headings = count(html, /<h3 class="anchor/g); // the page's own Markdown headings, not the card titles
  const problems = questions.length === 0 ? ['faq/index.html: no FAQPage JSON-LD'] : [];
  if (questions.length !== headings) problems.push(`faq/index.html: ${questions.length} marked-up questions for ${headings} visible ones`);
  for (const question of questions) if (!text.includes(question)) problems.push(`faq/index.html: "${question}" is marked up but not visible`);
  return problems;
}

/** RSS 2.0 with the channel fields, one self link and dated items. */
export function feedProblems(xml: string): string[] {
  const problems: string[] = [];
  if (!/<rss version="2\.0"/.test(xml)) problems.push('feed.xml: not RSS 2.0');
  for (const field of ['title', 'link', 'description']) {
    if (!new RegExp(`<channel>[\\s\\S]*?<${field}>[^<]+</${field}>`).test(xml)) problems.push(`feed.xml: channel has no <${field}>`);
  }
  if (count(xml, /<atom:link[^>]+rel="self"/g) !== 1) problems.push('feed.xml: needs one atom:link rel="self"');
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  if (items.length === 0) problems.push('feed.xml: no items');
  if (items.some((item) => !/<pubDate>[^<]+<\/pubDate>/.test(item) || !/<link>[^<]+\/<\/link>/.test(item))) problems.push('feed.xml: an item has no date or no slashed link');
  return problems;
}

/**
 * Checks the whole build.
 *
 * @param siteDir - the docs site folder
 * @returns every problem found
 */
export function checkBuild(siteDir: string): string[] {
  const problems: string[] = [];
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('docusaurus.config.ts: trailingSlash must be true (GitHub Pages)');
  if (!/^\s*onBrokenLinks: 'throw',/m.test(config)) problems.push("docusaurus.config.ts: onBrokenLinks must be 'throw'");
  const buildDir = path.join(siteDir, 'build');
  const canonicals = new Set<string>();
  for (const file of htmlFiles(buildDir)) {
    const html = readFileSync(path.join(buildDir, file), 'utf8');
    if (NOT_PAGES.has(file)) {
      if (/rel="canonical"|property="og:url"/.test(html)) problems.push(`${file}: the 404 page names an address of its own`);
      if (!/<meta[^>]+name="robots"[^>]+content="noindex/.test(html)) problems.push(`${file}: the 404 page is not noindex`);
      continue;
    }
    // A retired URL is a client-redirect stub, not a page: it stays out of the sitemap and must point at a built page.
    const redirect = /<meta[^>]+http-equiv="refresh"[^>]+content="0;\s*url=([^"]+)"/i.exec(html);
    if (redirect) {
      const target = new URL(redirect[1] ?? '', `${SITE_URL}/`).pathname;
      if (!existsSync(path.join(buildDir, target, 'index.html'))) problems.push(`${file}: redirects to ${target}, which was not built`);
      continue;
    }
    const page = pageProblems(html, file);
    problems.push(...page.problems);
    if (page.canonical) canonicals.add(page.canonical);
    if (file === 'index.html') problems.push(...homeProblems(html));
    if (file === 'faq/index.html') problems.push(...faqProblems(html));
  }
  const locs = new Set([...readFileSync(path.join(buildDir, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? ''));
  for (const loc of locs) if (!canonicals.has(loc)) problems.push(`sitemap.xml: ${loc} is not a built page's canonical`);
  for (const canonical of canonicals) if (!locs.has(canonical)) problems.push(`sitemap.xml: ${canonical} is missing`);
  const feed = path.join(buildDir, 'feed.xml');
  problems.push(...(existsSync(feed) ? feedProblems(readFileSync(feed, 'utf8')) : ['feed.xml: missing']));
  const robots = readFileSync(path.join(buildDir, 'robots.txt'), 'utf8');
  for (const line of [`Sitemap: ${SITE_URL}/sitemap.xml`, `Sitemap: ${SITE_URL}/feed.xml`]) {
    if (!robots.includes(line)) problems.push(`robots.txt: no "${line}"`);
  }
  if (!existsSync(path.join(buildDir, 'img', 'social-card.png'))) problems.push('img/social-card.png: the social card image is missing');
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const problems = checkBuild(siteDir);
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write('seo-contract: build/ passes\n');
}
