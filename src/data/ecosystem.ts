/**
 * "More from Zaions" on the SlackVault docs site. `ecosystem.json` is vendored from the central roster
 * (`projects-finalization-record/ecosystem/products.json`, commit in `sourceCommit`), already without SlackVault,
 * SNGDC, the notebook and FilesHub. The lines are this host's own angle (a reader setting a tool up), written from
 * the roster's checked facts only, and different from the product site's lines on purpose.
 */
import roster from './ecosystem.json';

export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly visitName: string;
  readonly liveUrl: string;
  readonly docsUrl: string | null;
  readonly line: string;
  readonly logo: string;
}

export const CURRENT_PRODUCT_ID = 'slackvault';
export const ECOSYSTEM_SOURCE_COMMIT: string = roster.sourceCommit;
export const ECOSYSTEM_UPDATED: string = roster.vendored;

const LINES: Readonly<Record<string, string>> = {
  'aoneahsan-portfolio': 'The developer who wrote SlackVault: 29 live products, 25 npm packages and nine services for hire.',
  achat: 'Chat with people you pick, found by username, invite link or QR code; anonymous rooms need no account.',
  callvault: 'Android call recording with a library you can play back, search, annotate and export.',
  'capacitor-auth-manager': 'A Capacitor package that keeps Firebase out of the sign-in path.',
  clearhire: 'Fifty-plus free career tools, a resume builder and a private tracker for job applications.',
  eatthis: 'Food suggestions by nutrient, mood or time of day, with a cheap pick and a note on when to ask a doctor.',
  empora: 'One WordPress plugin for WooCommerce modules, with a web dashboard for licences and store connections.',
  habitforge: 'Habit check-ins with friends, challenges and a leaderboard you can leave, on web and Android.',
  labflow: 'Run a diagnostic lab: validation from draft to released, with billing, inventory and quality control.',
  lifewell: 'Keep what the people in your life told you and like, with a family tree across generations.',
  'linux-cleanup': 'An x86_64 Linux desktop app and an MIT command line; scan and dry run never delete.',
  macleanup: 'macOS cleanup where sections that delete ask first, and some move files to the Trash instead.',
  'native-update': 'Live bundle updates for Capacitor, plus Flutter and React Native SDKs, with in-app review prompts.',
  netcage: 'Android profiles that block Wi-Fi, mobile data or both for chosen apps on chosen days and times.',
  pregnancypal: 'Weekly pregnancy notes on nutrition and exercise, and a one-page report for doctor visits on paid plans.',
  rentparty: 'A property game where the bank is handled for you and deeds stay put when play resumes.',
  smsapp: 'Bulk texts from your own Android SIM, built from contacts or a CSV, held until you release them.',
  'strata-storage': 'Zero-dependency storage for web, iOS and Android, with Keychain and encrypted preferences for secrets.',
  tilawah: 'Self-paced Tajweed and Tafseer lessons with progress tracking, and booked one-on-one recitation.',
  trizlink: 'Link-in-bio pages, chosen slugs and a best-effort click count for every short link.',
  'video-controls-plus': 'A browser extension with audio boost to 400%, colour correction, notes and 40+ shortcuts.',
  waylock: 'Plans a route through your stops on Android and hands it to Google Maps; internal testing only so far.',
  windowsweep: 'A Windows cleanup in 33 numbered sections, run with npx, that makes no network calls of its own.',
  ztools: 'Browser-friendly utilities on the web, Google Play and the Chrome Web Store, including a fair random picker.',
};

/** Every other product, in roster order. */
export const ECOSYSTEM_PRODUCTS: readonly EcosystemProduct[] = roster.products
  .filter((product) => product.id !== CURRENT_PRODUCT_ID && LINES[product.id] !== undefined)
  .map((product) => ({
    id: product.id,
    name: product.name,
    visitName: (product as { visitName?: string }).visitName ?? product.name,
    liveUrl: product.liveUrl,
    docsUrl: product.docsUrl ?? null,
    line: LINES[product.id] ?? '',
    logo: `/img/ecosystem/${product.id}.svg`,
  }));

/** The main products in the band above the footer, in the owner's order (2026-12-19). */
export const ECOSYSTEM_BAND: readonly EcosystemProduct[] = ECOSYSTEM_PRODUCTS.filter((product) => roster.main.includes(product.id));
