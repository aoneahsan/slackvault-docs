import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { useHistory, useLocation } from '@docusaurus/router';
import { SECTION_NAMES, useSitePages, type SitePage } from '@site/src/data/sitePages';
import styles from './discovery.module.css';

const EXTRA: readonly SitePage[] = [
  { title: 'Get SlackVault', description: 'Every place SlackVault is released.', permalink: '/apps/', section: 'docs', updated: null },
  { title: 'More from Zaions', description: 'The other apps built by Ahsan Mahmood and the Zaions team.', permalink: '/ecosystem/', section: 'docs', updated: null },
  { title: 'Updates feed', description: 'New and changed guides, newest first.', permalink: '/feed/', section: 'docs', updated: null },
  { title: 'About the developer', description: 'Who builds SlackVault, why, and its dated journey.', permalink: '/about-developer/', section: 'docs', updated: '2026-12-21' },
];

/** Lower-case words, so "Firebse setup" still finds "Firebase setup": every typed word may miss one letter. */
function matches(page: SitePage, query: string): boolean {
  const haystack = `${page.title} ${page.description} ${page.section}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => {
    if (haystack.includes(word)) return true;
    if (word.length < 4) return false;
    return [...word].some((_letter, index) => haystack.includes(word.slice(0, index) + word.slice(index + 1)));
  });
}

/** /sitemap: every page of these docs in cards by section, with search kept in the address (`?q=`). */
export default function Sitemap(): ReactNode {
  const pages = [...useSitePages(), ...EXTRA];
  const location = useLocation();
  const history = useHistory();
  const query = new URLSearchParams(location.search).get('q') ?? '';
  const shown = query ? pages.filter((page) => matches(page, query)) : pages;
  const sections = [...new Set(shown.map((page) => page.section))];

  const setQuery = (value: string): void => {
    const params = new URLSearchParams(location.search);
    if (value) params.set('q', value); else params.delete('q');
    history.replace({ search: params.toString() });
  };

  return (
    <Layout title="Sitemap: every SlackVault docs page" description="Every page of the SlackVault documentation, grouped by section: setup guides, reference, moving from other tools and white-label licensing, with search.">
      <main className={`container ${styles.page}`}>
        <h1>Sitemap</h1>
        <p className={styles.lead}>Every page of these docs, grouped the way the sidebar groups them. Type to narrow the list; a small typo still finds the page.</p>
        <p className={styles.machine}>
          <Link href="pathname:///sitemap.xml">sitemap.xml</Link>
          <Link href="pathname:///feed.xml">feed.xml</Link>
          <Link href="https://slackvault.aoneahsan.com/sitemap">The product site’s sitemap</Link>
        </p>
        <input className={styles.search} type="search" value={query} placeholder="Search the docs pages" aria-label="Search the docs pages"
          onChange={(event) => setQuery(event.target.value)} />
        {shown.length === 0 ? <p className={styles.empty}>No page matches “{query}”.</p> : null}
        {sections.map((section) => (
          <section key={section} className={styles.section}>
            <h2>{SECTION_NAMES[section] ?? section}</h2>
            <ul className={styles.cards}>
              {shown.filter((page) => page.section === section).map((page) => (
                <li key={page.permalink}>
                  <Link to={page.permalink}>{page.title}</Link>
                  <p>{page.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
