/**
 * The link law (owner, 2026-11-25): a link to one of our own sites, products or profiles passes credit and is
 * do-follow; every other site gets `nofollow`. One rule for the docs' Markdown links, the comparison facts and the
 * build check (plugins/seo-contract.ts), so they cannot disagree.
 */
const OWN_HOSTS = ['aoneahsan.com', 'zaions.com', 'trizlink.com', 'lifewellapp.com', 'playrentparty.com', 'nativeupdate.com', 'emporacommerce.com'] as const;
const OWN_PATHS = [
  'github.com/aoneahsan',
  'linkedin.com/in/aoneahsan',
  'npmjs.com/~aoneahsan',
  'npmjs.com/package/capacitor-auth-manager',
  'npmjs.com/package/strata-storage',
  'play.google.com/store/apps/details?id=com.aoneahsan.',
] as const;

export const OWN_REL = 'noopener';
export const THIRD_PARTY_REL = 'nofollow noopener noreferrer';

/** True when the absolute URL is ours: our domains, profiles, packages and store listings. */
export function isOwnedDestination(href: string): boolean {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, '');
    if (OWN_HOSTS.some((own) => host === own || host.endsWith(`.${own}`))) return true;
    const where = `${host}${url.pathname}${url.search}`;
    return OWN_PATHS.some((own) => where === own || where.startsWith(own.endsWith('.') ? own : `${own}/`) || where.startsWith(`${own}?`));
  } catch {
    return false;
  }
}

/** The `rel` an absolute link carries. */
export function relFor(href: string): string {
  return isOwnedDestination(href) ? OWN_REL : THIRD_PARTY_REL;
}
