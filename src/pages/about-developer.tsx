import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { relFor } from '@site/plugins/linkPolicy';
import { ABOUT_DEVELOPER as A, ABOUT_DEVELOPER_UPDATED, type AboutLink } from '@site/src/data/about-developer';
import { formatDay } from '@site/src/data/sitePages';
import styles from './about-developer.module.css';

const SITE_URL = 'https://slackvault-docs.aoneahsan.com';
const PAGE_URL = `${SITE_URL}/about-developer/`;
const PERSON_ID = 'https://aoneahsan.com/#person';
const TITLE = 'About the developer: Ahsan Mahmood';
const DESCRIPTION =
  'SlackVault is built by Ahsan Mahmood (aoneahsan) and the Zaions team: why he made it, its dated milestones since February 2026, and how it is put together.';

/** The page as an AboutPage about the owner, with its breadcrumb; the Person node is in the site-wide graph. */
const GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en',
      dateModified: ABOUT_DEVELOPER_UPDATED,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SlackVault Docs', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'About the developer', item: PAGE_URL },
      ],
    },
  ],
};

/** A link from the record: a path stays on this site; anything absolute opens in a new tab with the link law's rel. */
function RecordLink({ item, className }: { item: AboutLink; className?: string }): ReactNode {
  if (item.href.startsWith('/')) {
    return (
      <Link to={item.href} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} target="_blank" rel={relFor(item.href)} className={className}>
      {item.label}
    </a>
  );
}

/** `/about-developer/`: who builds SlackVault, why, the dated journey and how it is built. */
export default function AboutDeveloper(): ReactNode {
  const v = A.vision;
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(GRAPH)}</script>
      </Head>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <section className={styles.hero} aria-labelledby="about-developer-title">
          <p className={styles.kicker}>{A.kicker}</p>
          <Heading as="h1" id="about-developer-title">
            {A.heading}
          </Heading>
          <p className={styles.lead}>{A.lead}</p>
          <p className={styles.actions}>
            <RecordLink item={A.portfolio} className="button button--primary button--lg" />
            <RecordLink item={A.zaions} />
          </p>
        </section>

        <section className={styles.section} aria-labelledby="vision">
          <Heading as="h2" id="vision">
            {v.heading}
          </Heading>
          {v.before.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <figure className={styles.quote}>
            <blockquote>
              <p>{v.quote.text}</p>
            </blockquote>
            <figcaption>{v.quote.cite}</figcaption>
          </figure>
          {v.after.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <Heading as="h3" id="vision-plan">
            {v.tableHeading}
          </Heading>
          <div className={styles.planWrap}>
            <table className={styles.plan}>
              <caption>{v.tableCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">{v.columns.want}</th>
                  <th scope="col">{v.columns.today}</th>
                </tr>
              </thead>
              <tbody>
                {v.rows.map((row) => (
                  <tr key={row.want}>
                    <th scope="row">{row.want}</th>
                    <td>{row.today}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>{v.note}</p>
        </section>

        <section className={styles.section} aria-labelledby="journey">
          <Heading as="h2" id="journey">
            {A.journey.heading}
          </Heading>
          <p>{A.journey.intro}</p>
          <ol className={styles.log}>
            {A.journey.entries.map((entry) => (
              <li key={entry.date}>
                <p className={styles.day}>
                  <time dateTime={entry.date}>{formatDay(entry.date)}</time>
                </p>
                <div className={styles.entry}>
                  <Heading as="h3" id={`journey-${entry.date}`}>
                    {entry.title}
                  </Heading>
                  <p>{entry.text}</p>
                  <p className={styles.source}>{entry.source}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="built">
          <Heading as="h2" id="built">
            {A.built.heading}
          </Heading>
          <p>{A.built.intro}</p>
          <dl className={styles.built}>
            {A.built.items.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section} aria-labelledby="more">
          <Heading as="h2" id="more">
            {A.more.heading}
          </Heading>
          <ul className={styles.more}>
            {A.more.links.map((item) => (
              <li key={item.href}>
                <RecordLink item={item} />
                <span>{item.line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="contact">
          <Heading as="h2" id="contact">
            {A.contact.heading}
          </Heading>
          <p>{A.contact.text}</p>
          <p className={styles.actions}>
            {A.contact.links.map((item) => (
              <RecordLink key={item.href} item={item} />
            ))}
          </p>
          <p className={styles.updated}>
            {A.updatedLabel} <time dateTime={ABOUT_DEVELOPER_UPDATED}>{formatDay(ABOUT_DEVELOPER_UPDATED)}</time>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
