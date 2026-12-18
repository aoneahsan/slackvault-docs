import type { ReactNode } from 'react';
import { useLocation } from '@docusaurus/router';
import OriginalFooter from '@theme-original/Footer';
import EcosystemShowcase from '@site/src/components/ecosystem/EcosystemShowcase';

/** "More from Zaions" before the site footer on every page except /ecosystem, which is that list. */
export default function Footer(): ReactNode {
  const { pathname } = useLocation();
  const onDirectory = pathname.replace(/\/$/, '') === '/ecosystem';
  return (
    <>
      {onDirectory ? null : <EcosystemShowcase />}
      <OriginalFooter />
    </>
  );
}
