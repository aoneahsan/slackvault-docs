import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { formatDay, SECTION_NAMES, useSitePages } from '@site/src/data/sitePages';
import styles from './discovery.module.css';

/** /feed: the same list as /feed.xml, for people. Newest change first, each with the day its words changed. */
export default function Feed(): ReactNode {
  const pages = useSitePages()
    .filter((page) => page.updated !== null)
    .sort((a, b) => (b.updated ?? '').localeCompare(a.updated ?? ''))
    .slice(0, 50);
  return (
    <Layout title="Updates: new and changed SlackVault guides" description="The SlackVault docs pages that changed most recently, newest first, with the day each one changed. Subscribe to the same list as an RSS feed.">
      <main className={`container ${styles.page}`}>
        <h1>New and changed guides</h1>
        <p className={styles.lead}>
          The docs pages that changed most recently, newest first. Follow the same list in any feed reader with{' '}
          <Link href="pathname:///feed.xml">feed.xml</Link>.
        </p>
        <ul className={styles.cards}>
          {pages.map((page) => (
            <li key={page.permalink}>
              <span className={styles.date}>{formatDay(page.updated ?? '')} · {SECTION_NAMES[page.section] ?? page.section}</span>
              <br />
              <Link to={page.permalink}>{page.title}</Link>
              <p>{page.description}</p>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
