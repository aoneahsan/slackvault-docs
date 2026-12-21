import type { ReactNode } from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import { DOCS_HOME, DOCS_HOME_UPDATED } from '@site/src/data/home';
import { DOCS_LONG_AFTER, DOCS_LONG_BEFORE } from '@site/src/data/home-long';
import LongRead from '@site/src/components/home/LongRead';
import { OTHER_PLATFORMS } from '@site/src/data/platforms';
import styles from './index.module.css';

/** The visible FAQ below, as FAQPage JSON-LD: built from the same list, so the two never differ. */
const FAQ_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: DOCS_HOME.faq.map((entry) => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: { '@type': 'Answer', text: entry.answer },
  })),
}).replace(/</g, '\\u003c');

const UPDATED_LABEL = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
  new Date(`${DOCS_HOME_UPDATED}T00:00:00Z`),
);

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{DOCS_HOME.heading}</h1>
        <p className={styles.heroTagline}>{DOCS_HOME.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/getting-started/quick-start">
            Quick Start
          </Link>
          <Link className="button button--secondary button--lg" to="/intro">
            Read the introduction
          </Link>
          <Link className="button button--outline button--lg" href={DOCS_HOME.productLinks[0].to}>
            Open the app
          </Link>
        </div>
        <p className={styles.also}>
          <span>Get SlackVault</span>
          {OTHER_PLATFORMS.map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">All apps →</Link>
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title={DOCS_HOME.title} description={DOCS_HOME.description}>
      <Head>
        <script type="application/ld+json">{FAQ_JSON_LD}</script>
      </Head>
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className={clsx('container', styles.intro)}>
            {DOCS_HOME.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={clsx('container', styles.intro)}>
            <h2>{DOCS_HOME.startHeading}</h2>
            <ol className={styles.steps}>
              {DOCS_HOME.start.map((step) => (
                <li key={step.to}>
                  <div>
                    <Link to={step.to}>{step.title}</Link>
                    <p>{step.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <LongRead blocks={DOCS_LONG_BEFORE} />

        <section className={styles.section}>
          <div className="container">
            <h2>{DOCS_HOME.guidesHeading}</h2>
            <ul className={styles.guides}>
              {DOCS_HOME.guides.map((guide) => (
                <li key={guide.to}>
                  <Link to={guide.to}>{guide.title}</Link>
                  <p>{guide.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <LongRead blocks={DOCS_LONG_AFTER} />

        <section className={styles.section}>
          <div className={clsx('container', styles.intro, styles.faq)}>
            <h2>{DOCS_HOME.faqHeading}</h2>
            {DOCS_HOME.faq.map((entry) => (
              <div key={entry.question}>
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={clsx('container', styles.intro)}>
            <h2>{DOCS_HOME.productHeading}</h2>
            <p>{DOCS_HOME.productBody}</p>
            <div className={styles.productLinks}>
              {DOCS_HOME.productLinks.map((item) => (
                <Link key={item.to} className="button button--outline button--md" href={item.to}>
                  {item.title}
                </Link>
              ))}
            </div>
            <p className={styles.updated}>
              Built by <Link href="https://aoneahsan.com/">Ahsan Mahmood</Link> at Zaions. Last updated{' '}
              <time dateTime={DOCS_HOME_UPDATED}>{UPDATED_LABEL}</time>.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
