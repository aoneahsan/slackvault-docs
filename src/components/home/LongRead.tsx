import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

import type { LongBlock, LongItem } from '@site/src/data/home-long';
import styles from '@site/src/pages/index.module.css';

/** What each linked page is called, so a link says where it goes when it is read on its own. */
const PAGE_NAMES: Readonly<Record<string, string>> = {
  '/compare/slack': 'Slack’s own plans',
  '/guides/browser-extension': 'The browser extension guide',
  '/guides/firebase-setup': 'Configure Firebase',
  '/guides/search-and-export': 'Search and export',
  '/guides/slack-app-setup': 'Create the Slack app',
  '/guides/syncing-and-archive': 'Syncing and your archive',
  '/reference/architecture': 'Architecture',
  '/reference/slack-scopes': 'Slack scopes',
  'https://slackvault.aoneahsan.com': 'The SlackVault website',
  'https://slackvault.aoneahsan.com/install': 'The install page',
  'https://slackvault.aoneahsan.com/docs/firebase-setup': 'Firebase setup on the website',
};

/** A link to a page in these docs (`to`) or on the product site (`href`). */
function More({ to }: { to: string }): ReactNode {
  const name = PAGE_NAMES[to];
  if (!name) throw new Error(`LongRead: no page name for ${to}`);
  return to.startsWith('/') ? <Link to={to}>{name}</Link> : <Link href={to}>{name}</Link>;
}

function Item({ item }: { item: LongItem }): ReactNode {
  return (
    <li>
      {item.term ? <strong>{item.term} </strong> : null}
      {item.text}
      {item.to ? <> <More to={item.to} /></> : null}
    </li>
  );
}

/** One block of the docs home's long read (src/data/home-long.ts), in the page's existing section style. */
function Block({ block }: { block: LongBlock }): ReactNode {
  const items = block.list?.items.map((item) => <Item key={item.text.slice(0, 48)} item={item} />);
  return (
    <section className={styles.section} id={block.id}>
      <div className={clsx('container', styles.intro, styles.long)}>
        <h2 id={`${block.id}-title`}>{block.heading}</h2>
        {block.paragraphs.map((text) => (
          <p key={text.slice(0, 48)}>{text}</p>
        ))}
        {block.list ? block.list.ordered ? <ol>{items}</ol> : <ul>{items}</ul> : null}
        {block.after?.map((text) => (
          <p key={text.slice(0, 48)}>{text}</p>
        ))}
        {block.parts?.map((part) => (
          <div key={part.id}>
            <h3 id={part.id}>{part.heading}</h3>
            {part.paragraphs.map((text) => (
              <p key={text.slice(0, 48)}>{text}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Several long-read blocks in order. */
export default function LongRead({ blocks }: { blocks: readonly LongBlock[] }): ReactNode {
  return (
    <>
      {blocks.map((block) => (
        <Block key={block.id} block={block} />
      ))}
    </>
  );
}
