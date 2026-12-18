/**
 * The discovery pages and the feed (slackvault-docs#1 FEED-1…3, 2026-12-18).
 *
 * - `allContentLoaded` reads every published doc the docs plugin loaded (title, description, address and the day its
 *   words last changed, from front matter `last_update` or git) and hands the list to `/sitemap` and `/feed` as
 *   global data. Docusaurus prerenders both pages, so every link is in the built HTML.
 * - `postBuild` writes `/feed.xml`: RSS 2.0, one item per doc, newest change first, at most 50, each dated by its own
 *   last change, never by the build. It also makes `404.html` a real not-found page: GitHub Pages serves it for
 *   every unknown address, so it carries `noindex` and no canonical or `og:url` (the theme gives every page both).
 *
 * - `postBuild` also marks up `/faq/` as FAQPage, built from `docs/faq.md` itself (every `###` question and the
 *   prose under it), so the JSON-LD always says what the page shows (slackvault-docs#1, box 5).
 *
 * Every address is in the slashed form this host serves (`trailingSlash: true`): the docs plugin's own permalinks
 * are slashless, so they are normalised here once.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { LoadedContent as DocsContent } from '@docusaurus/plugin-content-docs';
import type { LoadContext, Plugin } from '@docusaurus/types';

export const PLUGIN_NAME = 'slackvault-site-pages';
const FEED_LIMIT = 50;

/** One published doc, as the discovery pages and the feed need it. */
export interface SitePage {
  readonly title: string;
  readonly description: string;
  readonly permalink: string;
  /** The section it sits in, from its folder: `guides`, `reference`, `compare`… or `docs` at the top. */
  readonly section: string;
  /** ISO date of its last real change, or null when neither front matter nor git can say. */
  readonly updated: string | null;
}

export interface SitePagesData {
  readonly pages: readonly SitePage[];
}

const XML_ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const xml = (value: string): string => value.replace(/[&<>"']/g, (char) => XML_ESCAPES[char] ?? char);

/** A path in this host's one form: ending in a slash. */
const slashed = (pathname: string): string => (pathname.endsWith('/') ? pathname : `${pathname}/`);

/**
 * The built 404 page as a real not-found page: `noindex`, and no canonical or `og:url` naming `/404.html/`.
 *
 * @param html - the built 404.html
 * @returns the page without an address of its own
 */
export function asNotFoundPage(html: string): string {
  return html
    .replace(/<link[^>]+rel="canonical"[^>]*>/g, '')
    .replace(/<meta[^>]+property="og:url"[^>]*>/g, '')
    .replace(/(<meta[^>]+name="robots"[^>]+content=")[^"]*(")/g, '$1noindex, follow$2');
}

/**
 * The RSS 2.0 feed of the docs.
 *
 * @param params.pages - every published doc
 * @param params.siteUrl - the site origin, no trailing slash
 * @param params.title - the channel title
 * @param params.description - the channel description
 * @returns the feed document
 */
export function renderFeed({ pages, siteUrl, title, description }: {
  pages: readonly SitePage[]; siteUrl: string; title: string; description: string;
}): string {
  const dated = pages.filter((page) => page.updated !== null).sort((a, b) => (b.updated ?? '').localeCompare(a.updated ?? ''));
  const newest = dated[0]?.updated ?? null;
  const items = dated.slice(0, FEED_LIMIT).map((page) => {
    const link = `${siteUrl}${page.permalink}`;
    return [
      '    <item>',
      `      <title>${xml(page.title)}</title>`,
      `      <link>${xml(link)}</link>`,
      `      <guid isPermaLink="true">${xml(link)}</guid>`,
      `      <pubDate>${new Date(`${page.updated}T00:00:00Z`).toUTCString()}</pubDate>`,
      `      <category>${xml(page.section)}</category>`,
      `      <description>${xml(page.description)}</description>`,
      '    </item>',
    ].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${xml(title)}</title>`,
    `    <link>${xml(`${siteUrl}/`)}</link>`,
    `    <description>${xml(description)}</description>`,
    '    <language>en-us</language>',
    ...(newest ? [`    <lastBuildDate>${new Date(`${newest}T00:00:00Z`).toUTCString()}</lastBuildDate>`] : []),
    `    <atom:link href="${xml(`${siteUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

/** Markdown to the plain words a reader sees: link text kept, emphasis and code marks dropped. */
const plain = (markdown: string): string =>
  markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The FAQ page's questions and answers, read from its Markdown: each `###` heading and the prose under it.
 *
 * @param markdown - `docs/faq.md`
 * @returns FAQPage JSON-LD
 */
export function faqJsonLd(markdown: string): string {
  const body = markdown.replace(/^---[\s\S]*?\n---\n/, '');
  const entries = [...body.matchAll(/^### (.+)\n([\s\S]*?)(?=^#{1,3} |^---$|(?![\s\S]))/gm)].map(([, question, answer]) => ({
    '@type': 'Question',
    name: plain(question ?? ''),
    acceptedAnswer: { '@type': 'Answer', text: plain(answer ?? '') },
  }));
  return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: entries }).replace(/</g, '\\u003c');
}

/** The docs site's discovery plugin. */
export default function sitePages(context: LoadContext): Plugin {
  let pages: SitePage[] = [];
  const siteUrl = context.siteConfig.url.replace(/\/$/, '');
  return {
    name: PLUGIN_NAME,
    allContentLoaded({ allContent, actions }) {
      const docs = allContent['docusaurus-plugin-content-docs']?.default as DocsContent | undefined;
      const version = docs?.loadedVersions[0];
      pages = (version?.docs ?? [])
        .filter((doc) => !doc.unlisted && !doc.draft)
        .map((doc) => ({
          title: doc.title,
          description: doc.description,
          permalink: slashed(doc.permalink),
          section: doc.sourceDirName === '.' ? 'docs' : doc.sourceDirName.split('/')[0] ?? 'docs',
          updated: doc.lastUpdatedAt ? new Date(doc.lastUpdatedAt).toISOString().slice(0, 10) : null,
        }))
        .sort((a, b) => a.permalink.localeCompare(b.permalink));
      actions.setGlobalData({ pages } satisfies SitePagesData);
    },
    async postBuild({ outDir, siteConfig }) {
      const feed = renderFeed({
        pages,
        siteUrl,
        title: `${siteConfig.title}: new and changed guides`,
        description: 'Guides and reference pages for SlackVault, a Slack archive that lives in your own Firebase project, newest change first.',
      });
      await writeFile(path.join(outDir, 'feed.xml'), feed, 'utf8');
      const faqPage = path.join(outDir, 'faq', 'index.html');
      const faq = faqJsonLd(await readFile(path.join(context.siteDir, 'docs', 'faq.md'), 'utf8'));
      const faqHtml = await readFile(faqPage, 'utf8');
      await writeFile(faqPage, faqHtml.replace('</head>', `<script type="application/ld+json">${faq}</script></head>`), 'utf8');
      const notFound = path.join(outDir, '404.html');
      await writeFile(notFound, asNotFoundPage(await readFile(notFound, 'utf8')), 'utf8');
    },
  };
}
