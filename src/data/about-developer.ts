/**
 * The /about-developer/ page's words (aoneahsan-cccs-about-developer), copied from the product website's record
 * (`slackvault/website/src/data/about-developer.ts`) with this site's links; change both together.
 *
 * Sources: the owner's vision record in the project root (2026-11-07); every journey date is a commit in the product
 * repository or this one, or an entry on the product's updates feed.
 */
const PRODUCT_URL = 'https://slackvault.aoneahsan.com';
const PROJECT_PAGE = { label: 'The SlackVault project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.slackvault' } as const;

/** The day these words last changed: the sitemap's lastmod and the visible date. */
export const ABOUT_DEVELOPER_UPDATED = '2026-12-21';

export interface AboutLink {
  readonly label: string;
  readonly href: string;
}

export interface JourneyEntry {
  /** ISO `YYYY-MM-DD`, read from the record named in `source`. */
  readonly date: string;
  readonly title: string;
  readonly text: string;
  /** Where the date comes from, shown beside the entry. */
  readonly source: string;
}

export const ABOUT_DEVELOPER = {
  kicker: 'About the developer',
  heading: 'Built by Ahsan Mahmood',
  lead: 'SlackVault is made by Ahsan Mahmood, who goes by aoneahsan online, and the Zaions team he founded. He built it for teams that like Slack but have no revenue yet, so that last quarter’s messages and files are not lost just because nobody can pay per seat.',
  portfolio: { label: 'Visit Ahsan’s portfolio', href: 'https://aoneahsan.com' },
  zaions: { label: 'Zaions, where his products live', href: 'https://zaions.com' },

  vision: {
    heading: 'Why he built it',
    before: [
      'Ahsan starts from a fair point about Slack: it is very good, and its paid plans are generous. His problem is the stretch before a team can pay for them. When we read Slack’s own pages on 7 November 2026, the Free plan showed 90 days of message history, and data on free workspaces was deleted once it was over a year old. For an organization with no income yet, he did not think losing its own files and decisions that way was acceptable.',
    ],
    quote: { text: 'Slack itself is very good. I won’t say otherwise.', cite: 'Ahsan Mahmood, 7 November 2026' },
    after: [
      'So the plan he set out is short. A team gives SlackVault a backend it owns, adds SlackVault to its workspace, and from then on its messages are kept in that team’s storage, not in ours.',
    ],
    tableHeading: 'What he wants, and where it stands',
    tableCaption: 'His plan for SlackVault beside what ships today',
    columns: { want: 'He wants', today: 'Today' },
    rows: [
      {
        want: 'Messages saved in a backend the organization owns',
        today: 'Shipped, on Firebase: the archive is written to Cloud Firestore in a project the team creates.',
      },
      {
        want: 'Supabase as that backend, because its free plan is enough',
        today: 'Planned. The code runs on Firebase today.',
      },
      {
        want: 'Files kept in the organization’s own Google Drive',
        today: 'Planned. Today a file copy, when copying is switched on in the extension build, goes to FilesHub at a public, hard-to-guess link.',
      },
      {
        want: 'One step that sends the whole archive back into Slack, once the team can afford Slack’s plans',
        today: 'Planned. SlackVault only reads from Slack today.',
      },
    ],
    note: 'Everywhere else on this site we describe only the shipped column.',
  },

  journey: {
    heading: 'How SlackVault got here',
    intro: 'Each entry is dated from a record we can point to: the release notes on the updates feed, or a commit in the code. Nothing here is estimated.',
    entries: [
      {
        date: '2026-02-01',
        title: 'The beta is announced',
        text: 'The first public word on SlackVault: a Slack backup that writes to the team’s own Firebase project rather than to ours.',
        source: 'Updates feed',
      },
      {
        date: '2026-02-10',
        title: 'Version 0.1.0',
        text: 'Slack connected over OAuth, messages backed up, and exports in JSON, CSV, HTML and Markdown.',
        source: 'Updates feed, 0.1.0',
      },
      {
        date: '2026-06-23',
        title: 'The documentation site opens',
        text: 'A separate site for the setup, so the Slack app, the Firebase project and the extension can be walked through one step at a time.',
        source: 'Commit a9be9ae, documentation repository',
      },
      {
        date: '2026-07-22',
        title: 'Version 0.2.0',
        text: 'The extension writes to the team’s own Firebase project while signed in. Thread replies join the sync, and an official Slack workspace export can be imported.',
        source: 'Updates feed, 0.2.0',
      },
      {
        date: '2026-11-05',
        title: 'The website moves to Cloudflare Pages',
        text: 'The site is served from Cloudflare Pages, on its free tier, which is part of why SlackVault can cost nothing.',
        source: 'Commit 4c88f17',
      },
      {
        date: '2026-11-07',
        title: 'His reasons go on record',
        text: 'Ahsan’s account of why SlackVault exists is written down, and the site starts comparing it with other ways to keep Slack history, each price dated and sourced.',
        source: 'Owner vision record; commit d5c7db6',
      },
      {
        date: '2026-11-08',
        title: 'A mark of its own',
        text: 'SlackVault gets its own mark, the message door, on the site and the extension, and a tagline without Slack’s name in it.',
        source: 'Commit b51e97e',
      },
      {
        date: '2026-11-13',
        title: 'A white-label licence',
        text: 'A business can license SlackVault to run under its own name, or buy the source outright.',
        source: 'Updates feed; commit 4021b6f',
      },
      {
        date: '2026-11-18',
        title: 'Installable, with nothing cached',
        text: 'The website installs as an app on a phone or a desktop. It keeps no offline copy, and shows a connection screen when the network drops.',
        source: 'Commit 1018005',
      },
      {
        date: '2026-11-20',
        title: 'An Android build',
        text: 'Version 0.3.0 of the Android app is built and checked. It has no public release yet.',
        source: 'Commit c188b1b',
      },
      {
        date: '2026-12-18',
        title: 'Pages a crawler can read',
        text: 'Every public page is served as finished HTML, so search engines and AI assistants read the same words a person does.',
        source: 'Commit 3e723ee',
      },
      {
        date: '2026-12-21',
        title: 'The home page becomes a guide',
        text: 'A long read on the home page, written from the product’s own code: search, exports, the extension, privacy and the comparisons.',
        source: 'Commit a97c57d',
      },
    ] satisfies readonly JourneyEntry[],
  },

  built: {
    heading: 'How it is built',
    intro: 'We ship or run three parts: the extension, the web app and a small Worker. Not one of them is a database of your messages.',
    items: [
      {
        term: 'The extension',
        text: 'A Manifest V3 extension for Chrome, Edge and Brave, built with WXT. It makes every Slack API call from your own browser, every 15 minutes while the browser is open. Today it is loaded unpacked from the install page.',
      },
      {
        term: 'The web app',
        text: 'React 19 and TypeScript, built with Vite and served from Cloudflare Pages. It reads the archive from your Firebase project to list, search and export it.',
      },
      {
        term: 'The Worker',
        text: 'A small Cloudflare Worker holds the Slack app secret. It swaps the sign-in code for a token, refreshes that token, and sends the site’s own emails. It never sees a message.',
      },
      {
        term: 'Your storage',
        text: 'Messages, channels, members and file records go to Cloud Firestore in a Firebase project you create. Inside Google’s free tier that costs nothing, and SlackVault itself is $0 on one plan.',
      },
      {
        term: 'Slack access',
        text: 'Read scopes only, so it cannot post, edit or delete anything in a workspace.',
      },
      {
        term: 'Promotions',
        text: 'No ad network. The only promotions on these sites are for other Zaions products, in the band above the footer.',
      },
    ],
  },

  more: {
    heading: 'More from Ahsan and Zaions',
    links: [
      { label: 'More from Zaions', href: '/ecosystem/', line: 'Every other product the Zaions team builds, each with its own site.' },
      { label: 'Ahsan’s projects', href: 'https://aoneahsan.com/projects', line: 'The project list on aoneahsan.com.' },
      { label: PROJECT_PAGE.label, href: PROJECT_PAGE.href, line: 'SlackVault on his portfolio.' },
      { label: 'Zaions', href: 'https://zaions.com', line: 'The company behind SlackVault and the other Zaions products.' },
      { label: 'GitHub', href: 'https://github.com/aoneahsan', line: 'His public repositories and packages.' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aoneahsan', line: 'His work history.' },
    ],
  },

  contact: {
    heading: 'Getting in touch',
    text: 'Questions, bug reports and security problems about SlackVault go through the contact page, which reaches the team directly. Setup trouble is usually solved faster by the guides on this site and the support page.',
    links: [
      { label: 'Contact the team', href: `${PRODUCT_URL}/contact` },
      { label: 'Support and setup help', href: `${PRODUCT_URL}/support` },
    ] satisfies readonly AboutLink[],
  },

  updatedLabel: 'Last updated',
} as const;
