import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import { EcosystemCard } from '@site/src/components/ecosystem/EcosystemShowcase';
import { CURRENT_PRODUCT_ID, ECOSYSTEM_PRODUCTS, ECOSYSTEM_SOURCE_COMMIT, ECOSYSTEM_UPDATED } from '@site/src/data/ecosystem';
import styles from '@site/src/components/ecosystem/styles.module.css';

const PRODUCTS = ECOSYSTEM_PRODUCTS.filter((product) => product.id !== CURRENT_PRODUCT_ID);

/** /ecosystem: every other Zaions product, with links to its site and documentation. */
export default function Ecosystem(): ReactNode {
  return (
    <Layout
      title="More from Zaions: other apps by our team"
      description="The other apps and packages Ahsan Mahmood and the Zaions team build, from chat and call records to lab software and cleanup tools, each with its own docs."
    >
      <main className={`container margin-vert--xl ${styles.page}`}>
        <h1>More from Zaions</h1>
        <p>
          SlackVault is one of {PRODUCTS.length + 1} products Ahsan Mahmood builds at Zaions. Most of them keep their own
          documentation site like this one; each card links to the product and, where there is one, to its docs.
        </p>
        <ul className={styles.grid}>
          {PRODUCTS.map((product) => (
            <li key={product.id}><EcosystemCard product={product} level={2} /></li>
          ))}
        </ul>
        <p>From the Zaions product roster, commit {ECOSYSTEM_SOURCE_COMMIT}, updated {ECOSYSTEM_UPDATED}.</p>
      </main>
    </Layout>
  );
}
