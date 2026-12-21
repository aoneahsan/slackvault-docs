/**
 * The docs home page's words, in one record: the page renders it and its FAQ JSON-LD is built from the same list,
 * so the marked-up questions are always the visible ones. Written for someone about to set SlackVault up, which
 * is a different reader from the product site's home page; claims match what ships (read-only scopes, 15-minute
 * sync, 50-result search, the public file-copy link, $0).
 */
export interface DocLink {
  readonly title: string;
  readonly to: string;
  readonly line: string;
}

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

/** The day this page's words last changed, shown on the page. */
export const DOCS_HOME_UPDATED = '2026-12-21';

export const PRODUCT_URL = 'https://slackvault.aoneahsan.com/';

export const DOCS_HOME = {
  title: 'Set up your own Slack archive',
  description:
    'Set up SlackVault step by step: create the Slack app, connect your own Firebase project, load the extension, then sync, search and export your Slack history.',
  heading: 'SlackVault documentation',
  tagline: 'Set up a Slack archive that lives in your own Firebase project.',
  intro: [
    'SlackVault copies the messages, threads and reactions your Slack plan still returns into a Firebase project that belongs to you, and gives you a web app to read, search and export them. It never writes to Slack, and it is not made by or connected to Slack.',
    'These docs are for the person doing the setup: usually whoever looks after the workspace, with permission to install a Slack app and a Google account for Firebase. Nothing here needs a server or a paid plan. You create three things that stay yours (a Slack app, a Firebase project and the browser extension) and SlackVault connects them.',
    'Read them in order the first time and the whole setup is one sitting. Later, come back for the reference pages: which Slack scopes do what, how the archive is laid out in Firestore, why a sync of a large workspace takes the time it does, and how to move over from Slack’s own export or another backup tool. When something here disagrees with what you see in the app, the app is right and this page is the bug.',
  ],
  startHeading: 'Start here',
  start: [
    { title: 'Check what you need', to: '/getting-started/installation', line: 'A workspace where you can install an app, a Google account, and Chrome, Edge or Brave.' },
    { title: 'Create the Slack app', to: '/guides/slack-app-setup', line: 'From the SlackVault manifest, with read-only scopes, installed to your workspace.' },
    { title: 'Connect your Firebase project', to: '/guides/firebase-setup', line: 'Turn on Firestore, copy the web config, and set the rules that keep it yours.' },
    { title: 'Load the browser extension', to: '/guides/browser-extension', line: 'It does the syncing, every 15 minutes while your browser is open.' },
    { title: 'Run the first sync', to: '/guides/syncing-and-archive', line: 'A full pass first, then only what is new; then browse what it kept.' },
  ] satisfies readonly DocLink[],
  guidesHeading: 'Popular guides',
  guides: [
    { title: 'Quick start', to: '/getting-started/quick-start', line: 'The whole setup on one page, for when you have done this before.' },
    { title: 'Search and export', to: '/guides/search-and-export', line: 'Find a thread by channel, person and date, and export to JSON, CSV, HTML or Markdown.' },
    { title: 'Slack OAuth scopes', to: '/reference/slack-scopes', line: 'Every scope SlackVault asks for, what it reads, and why none of them can write.' },
    { title: 'Data model', to: '/reference/data-model', line: 'How messages, channels, members and file records are laid out in Firestore.' },
    { title: 'Architecture', to: '/reference/architecture', line: 'The website, the extension, the Cloudflare Worker and the Slack app, and what each one sees.' },
    { title: 'Slack API and rate limits', to: '/reference/api-and-rate-limits', line: 'Which Slack endpoints are read and roughly how long a first sync takes by workspace size.' },
    { title: 'Feature catalog', to: '/reference/features', line: 'Everything SlackVault does today, and the parts it leaves out on purpose.' },
    { title: 'Moving to SlackVault', to: '/compare', line: 'Coming from Slack’s export, Slackdump, Backupery or another chat app, with dated prices and sources.' },
    { title: 'White-label and licensing', to: '/white-label', line: 'Running SlackVault for the teams you look after, under your own name.' },
    { title: 'Frequently asked questions', to: '/faq', line: 'Privacy, where the data sits, costs and what is supported.' },
  ] satisfies readonly DocLink[],
  faqHeading: 'Before you start',
  faq: [
    {
      question: 'Do I need to be a Slack admin?',
      answer: 'You need permission to install an app in the workspace. On many workspaces that is an admin or owner; others let members install apps that only read.',
    },
    {
      question: 'How long does the setup take?',
      answer: 'Most of it is creating the Slack app and the Firebase project, each a few minutes in their consoles. The first sync of a large workspace takes longer because Slack limits how fast any app can read.',
    },
    {
      question: 'Where do my messages end up?',
      answer: 'In Cloud Firestore inside your Firebase project. SlackVault has no database of its own holding them. File copies, when switched on, go to FilesHub at a public, hard-to-guess link instead.',
    },
    {
      question: 'Does the archive keep growing if I close my browser?',
      answer: 'No. The extension does the syncing, so nothing runs while the browser is closed. The next run catches up on whatever Slack still returns.',
    },
    {
      question: 'What does SlackVault cost?',
      answer: 'Nothing. Your Firebase project is free within Google’s free tier; past it, Google bills you directly for your own project.',
    },
  ] satisfies readonly Faq[],
  productHeading: 'The app, the price and the download',
  productBody: 'The archive itself lives in the web app. The extension install page has the current build and the steps for loading it, since it is not in a browser store yet.',
  productLinks: [
    { title: 'Open the SlackVault web app', to: PRODUCT_URL, line: '' },
    { title: 'See SlackVault pricing', to: 'https://slackvault.aoneahsan.com/pricing', line: '' },
    { title: 'Download the browser extension', to: 'https://slackvault.aoneahsan.com/install', line: '' },
  ] satisfies readonly DocLink[],
} as const;
