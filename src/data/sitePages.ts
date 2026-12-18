import { usePluginData } from '@docusaurus/useGlobalData';
import type { SitePage, SitePagesData } from '../../plugins/site-pages';

export type { SitePage };

/** Every published doc, as plugins/site-pages.ts loaded it at build time. */
export function useSitePages(): readonly SitePage[] {
  return (usePluginData('slackvault-site-pages') as SitePagesData).pages;
}

/** Readable section names for the folders docs live in. */
export const SECTION_NAMES: Readonly<Record<string, string>> = {
  docs: 'Overview',
  'getting-started': 'Getting started',
  guides: 'Guides',
  reference: 'Reference',
  compare: 'Moving to SlackVault',
  'white-label': 'White-label and licensing',
};

/** A date as "18 December 2026". */
export function formatDay(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
