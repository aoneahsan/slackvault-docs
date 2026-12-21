/**
 * The long part of the docs home: written for the person doing the setup and living with it afterwards, not for
 * someone deciding whether to use SlackVault (that is the product site's home). Rendered by
 * `src/components/home/LongRead.tsx`, between the guides and the questions.
 *
 * Checked on 21 December 2026 against the product's code in the sibling `slackvault/` repository: the 15-minute
 * alarm (`extension/entrypoints/background.ts`), the sync order and pacing (`extension/src/background/sync.ts`), the
 * popup's states (`extension/entrypoints/popup/Popup.tsx`), the onboarding steps and their error messages
 * (`website/src/features/onboarding/`), the security rules (`website/firestore.tenant.rules`), the collections
 * (`website/src/services/firestore/index.ts`) and the search page size (`.../messages.ts`). Where an older guide in
 * these docs says otherwise, the code wins and this page follows the code.
 */
export interface LongItem {
  readonly term?: string;
  readonly text: string;
  /** A page in these docs, or on the product site, that covers the item in full. */
  readonly to?: string;
}

export interface LongPart {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface LongBlock {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: { readonly ordered?: boolean; readonly items: readonly LongItem[] };
  readonly after?: readonly string[];
  readonly parts?: readonly LongPart[];
}

const SITE = 'https://slackvault.aoneahsan.com';

export const DOCS_LONG_BEFORE: readonly LongBlock[] = [
  {
    id: 'how-the-pieces-fit',
    heading: 'How the pieces fit together',
    paragraphs: [
      'Five things take part in a SlackVault setup, and three of them are yours. Most confusion during setup comes from not knowing which piece is talking to which, so here they are with what each one can see.',
    ],
    list: {
      items: [
        {
          term: 'The Slack app.',
          text: 'Slack’s record of what SlackVault may do in your workspace: twelve read scopes and nothing else. It is what you approve on Slack’s consent screen.',
          to: '/reference/slack-scopes',
        },
        {
          term: 'The web app at slackvault.aoneahsan.com.',
          text: 'Where you sign in with Google, start the Slack connection, paste your Firebase config, and later read, search, export and import. It reads your archive straight from your Firebase project.',
          to: SITE,
        },
        {
          term: 'The browser extension.',
          text: 'The only piece that calls Slack’s API and the only piece that writes the archive. It runs in Chrome, Edge or Brave, every 15 minutes, while the browser is open.',
          to: '/guides/browser-extension',
        },
        {
          term: 'The Cloudflare Worker.',
          text: 'A small piece of ours that swaps Slack’s sign-in code for a token, and an expiring token for a fresh one. It holds the Slack app secret so neither the website nor the extension has to, and it never sees a message.',
          to: '/reference/architecture',
        },
        {
          term: 'Your Firebase project.',
          text: 'Cloud Firestore in a project you create with your own Google account. The archive lives here and nowhere else; we have no access to it.',
          to: '/guides/firebase-setup',
        },
      ],
    },
    after: [
      'The website and the extension talk through a channel Chrome only opens to the SlackVault website, so no other page you visit can hand the extension a token or read one from it. Once you see that the extension is the worker and the website is the window, most of the troubleshooting map further down explains itself.',
    ],
  },
  {
    id: 'setup-in-one-sitting',
    heading: 'Setup in one sitting',
    paragraphs: [
      'Have these ready before you start: permission to install an app in the Slack workspace, a Google account for Firebase (the same one you will sign in to SlackVault with is simplest), and Chrome, Edge or Brave on a computer that is usually on during the working day. The extension can only sync while that browser is open, so a laptop that lives in a drawer makes a poor host.',
    ],
    list: {
      ordered: true,
      items: [
        { text: 'Sign in to the web app with Google and open Get Started. It shows three steps: Connect Slack, Configure Firebase and Install Extension, and each opens only once the one before it is done.' },
        { text: 'Connect Slack. Slack shows its consent screen with the read scopes; approve, and you come back to the web app with the workspace connected.', to: '/guides/slack-app-setup' },
        {
          text: 'Create the Firebase project and switch on Cloud Firestore. Pick the database location with care: Firestore does not let you move it later. Firebase may offer a test mode while creating the database; it leaves the data open for a while, so replace it with SlackVault’s rules in step 5 before the first sync.',
          to: '/guides/firebase-setup',
        },
        {
          text: 'Paste the project’s web config into Configure Firebase. Paste the object itself, the part between the braces with apiKey, authDomain and projectId, not the whole script around it. SlackVault tries the project before saving.',
        },
        {
          text: 'Publish the security rules. The Firebase setup page in the web app prints them with your Google address already in place, so only that account can read or write the archive. Copy them into the Rules tab of Firestore and publish.',
          to: `${SITE}/docs/firebase-setup`,
        },
        { text: 'Load the extension: download the ZIP from the install page, unpack it to a folder you will keep, turn on developer mode on your browser’s extensions page and choose Load unpacked.', to: `${SITE}/install` },
        { text: 'Go back to the web app. It hands the extension your Slack connection and a sign-in to your Firebase project; the extension popup should now show your workspace instead of “Setup Required”.' },
        { text: 'Start the first sync with Sync Now in the popup. Leave the browser open until it finishes; the progress bar in the popup and on the dashboard shows how far it has got.' },
      ],
    },
    after: [
      'Deleting the unpacked folder later removes the extension, so put it somewhere you will not tidy away. When a new version comes out, it is loaded the same way, because an unpacked extension does not update itself.',
    ],
  },
  {
    id: 'your-first-task',
    heading: 'Your first task: find one old decision',
    paragraphs: [
      'A fresh archive is easiest to trust once you have used it for something real. A good first task is the one SlackVault was built for: find a decision that is about to drop out of Slack’s window, and keep a copy you can hand to someone.',
    ],
    list: {
      ordered: true,
      items: [
        { text: 'Open the archive in the web app and pick the channel where the decision was made.' },
        { text: 'Scroll back. Messages load newest first, a page at a time, and a message with replies opens its thread with the replies in the order they were written.' },
        { text: 'If you remember a word from it, use search and hold it to that channel. Search checks the newest 50 messages that fit, so the channel filter is what lets it reach back.' },
        { text: 'Export that channel as Markdown or HTML for a person to read, or as JSON if a script will read it. Pick a date range to keep the file small.', to: '/guides/search-and-export' },
      ],
    },
    after: [
      'If the thread is not there at all, check the first sync finished, then check the date: anything older than your Slack plan showed on the day of the first sync was already out of reach.',
    ],
  },
  {
    id: 'bringing-old-history-in',
    heading: 'Bringing older history in',
    paragraphs: [
      'The sync starts from whatever Slack still returns on the day you install it. If a workspace owner downloaded a Slack export earlier, or you exported from SlackVault in another browser, the Import page can add that history to the same archive.',
      'Import reads one JSON file, not a ZIP. A SlackVault export is already one file. A Slack export is a ZIP of many small files, one folder per channel, so it has to be merged into one file first; the comparison page on Slack’s own plans has a short command that does it with jq, for public channels. Private channels and direct messages come in separate export files that the command does not cover.',
      'Connect the workspace before importing: the Import page writes into a connected workspace and says so if there is none. It then asks how to treat what is already there.',
    ],
    list: {
      items: [
        { term: 'Merge:', text: 'adds new records and updates the ones that already exist. The safe choice almost every time.' },
        { term: 'Skip Duplicates:', text: 'only adds new records and leaves existing ones untouched.' },
        { term: 'Replace:', text: 'deletes all existing data for the workspace and imports the file fresh. Use it only when you mean it.' },
      ],
    },
    after: [
      'When it finishes, the page lists how many messages, files, users and channels came in, how many were skipped as duplicates and how many errors there were. Messages from the import and from the sync sit side by side, so search and export treat them the same.',
    ],
  },
];

export const DOCS_LONG_AFTER: readonly LongBlock[] = [
  {
    id: 'every-fifteen-minutes',
    heading: 'What happens every 15 minutes',
    paragraphs: [
      'The extension sets a browser alarm for every 15 minutes. Each time it fires, the extension makes one run through the workspace: it checks it still holds a sign-in for your Firebase project, reads the workspace details and member list, lists every conversation it can see, then asks each one only for what arrived since the last run, and fetches the replies of new threads.',
      'Slack limits how fast any app may read, so the extension waits 200 milliseconds between conversations and 400 milliseconds between thread fetches. If Slack still says “too many requests” for a thread, that thread is skipped for the run and noted in the log; the run does not fail. A Firebase sign-in lasts about an hour, and the extension renews it during long runs.',
      'You can watch a run happen. The popup shows a progress bar and may name the channel it is reading. An open dashboard tab in the web app shows the same progress live, but only as a phase and counts: a message passed to a web page can be read by any script on that page, so private channel names stay inside the extension. When a run ends, the totals and the time of the next scheduled sync update in both places.',
      'If the browser was closed overnight, nothing ran overnight. The next run asks for everything since the last one, so a gap closes by itself, as long as the missing messages are still inside your Slack plan’s window. If the extension has no Firebase project for the workspace, the run stops and says so rather than writing anywhere else.',
    ],
  },
  {
    id: 'where-things-live',
    heading: 'Where things live in your Firestore',
    paragraphs: [
      'Open Firestore in the Firebase console and you will find the archive in plain collections whose names start with sv_: sv_workspaces, sv_channels, sv_messages, sv_users, sv_files and sv_sync_status. Each message is its own document with its workspace, channel, author, timestamp and thread, so you can query them from your own code as easily as SlackVault does.',
      'The web app always asks Firestore for a limited page (20 documents by default, 50 at most), which keeps a busy archive inside the free tier’s daily reads. If a query you run yourself asks for an index, Firestore’s error message includes a link that creates it.',
    ],
    parts: [
      {
        id: 'where-files-live',
        heading: 'Files are the exception',
        paragraphs: [
          'sv_files holds a record of every shared file: its name, type and the channels it appeared in. The bytes are not in your project. When file copying is switched on in the extension build, each file is uploaded to FilesHub, our file storage, at a public link that is hard to guess but opens for anyone who has it.',
        ],
      },
    ],
  },
  {
    id: 'glossary',
    heading: 'Glossary',
    paragraphs: ['The terms these docs use, in the sense they use them.'],
    list: {
      items: [
        { term: 'Archive:', text: 'the sv_ collections in your Firestore for one or more workspaces.' },
        { term: 'Incremental run:', text: 'any run after the first, which asks Slack only for what is new.' },
        { term: 'User token:', text: 'the Slack token SlackVault reads with. It acts as you, so it sees the private channels and direct messages you can see, and no others.' },
        { term: 'Token rotation:', text: 'Slack’s setting that makes tokens expire; the Worker refreshes them.' },
        { term: 'Web config:', text: 'the block of Firebase settings, apiKey to appId, that names your project.' },
        { term: 'Security rules:', text: 'Firestore’s access rules. SlackVault’s allow one Google account and nobody else.' },
        { term: 'Unpacked extension:', text: 'an extension loaded from a folder in developer mode instead of from a store.' },
        { term: 'Workspace:', text: 'one connected Slack workspace. Its records carry its workspace ID, so two workspaces in one project never mix.' },
        { term: 'Sync Now:', text: 'the popup button that starts a run straight away instead of waiting for the next 15-minute mark.' },
        { term: 'Popup:', text: 'the small window that opens from the extension’s toolbar icon, with Sync Now and the last sync time.' },
        { term: 'Slack export:', text: 'the archive a workspace owner downloads from Slack. Merged into one JSON file, it can be imported.' },
      ],
    },
  },
  {
    id: 'troubleshooting-map',
    heading: 'Troubleshooting map',
    paragraphs: ['Find what you are seeing, then go where it points. Most problems are one of these.'],
    list: {
      items: [
        { term: 'The popup says “Setup Required”.', text: 'The extension has no Slack connection yet. Authorise SlackVault on the website; the workspace is handed to the extension by itself.' },
        { term: 'The popup says “Almost there”.', text: 'Slack is connected but the extension does not know your Firebase project. Finish Configure Firebase on the website.' },
        { term: '“Invalid JSON format” when pasting the config.', text: 'Paste only the config object, braces included, not the surrounding JavaScript.', to: '/guides/firebase-setup' },
        { term: '“Could not connect to Firebase”.', text: 'Check the projectId is right and that Cloud Firestore has been created in that project.', to: '/guides/firebase-setup' },
        { term: '“Could not reach the extension” on the website.', text: 'The extension is not loaded in this browser, or it was removed with its folder. Load it again from the install page.', to: `${SITE}/install` },
        { term: 'Writes fail with “permission denied”.', text: 'The rules were not published, or you are signed in with a different Google account from the one in the rules.' },
        { term: 'A private channel is missing.', text: 'SlackVault reads as you, so it only sees private channels you are a member of.', to: '/reference/slack-scopes' },
        { term: 'Old messages are missing.', text: 'They were outside your Slack plan’s window before the first sync, and no app can fetch them now. The page on Slack’s own plans explains the window.', to: '/compare/slack' },
        { term: 'Search does not find an old message.', text: 'Search checks the newest 50 messages that fit. Hold it to the channel, or open the channel and scroll.', to: '/guides/search-and-export' },
        { term: 'Nothing synced since yesterday.', text: 'The browser with the extension was closed. Open it; the next run catches up.', to: '/guides/syncing-and-archive' },
        { term: 'A new version came out but nothing changed.', text: 'Unpacked extensions do not update themselves. Load the new build the same way you loaded the first.', to: '/guides/browser-extension' },
      ],
    },
  },
  {
    id: 'keeping-it-healthy',
    heading: 'Keeping it healthy, a few minutes a week',
    paragraphs: [
      'An archive nobody looks at can stop growing without anyone noticing, usually because the browser that ran it moved to another machine. A short weekly look catches that.',
    ],
    list: {
      items: [
        { text: 'Open the popup or Settings in the web app and read the last sync time. Anything older than a working day means the browser has not been running.' },
        { text: 'Glance at the storage figures in Settings, which split the archive into messages, files and attachments, user profiles, and metadata and indexes.' },
        { text: 'Once a month, open Usage in the Firebase console. Your project’s quota is yours, and Google, not us, bills anything past the free tier.' },
        { text: 'Check the install page now and then: it always carries the current extension build, and an unpacked extension never fetches one by itself.', to: `${SITE}/install` },
      ],
    },
  },
  {
    id: 'leaving-cleanly',
    heading: 'Pausing or leaving cleanly',
    paragraphs: [
      'There are two switches in Settings and they do different things. Disconnect Workspace stops automatic syncing and removes your Slack token, and keeps everything already backed up: right for a project that has ended. Delete all data removes messages and threads, files and attachments, member profiles, channel information and sync history from the archive, after you type a confirmation.',
      'Removing every trace takes three separate steps, because the pieces sit in places you control: revoke the app in Slack, delete the archive from your Firebase project (or the whole project), then delete your SlackVault account. The product site’s account deletion page walks through each one.',
    ],
  },
  {
    id: 'before-you-rely-on-it',
    heading: 'Limits to know before you rely on it',
    paragraphs: [
      'SlackVault is read-only, so there is no way to send the archive back into Slack. It cannot fetch what Slack no longer returns to apps. It does not run in Firefox or Safari, it is not in any extension store yet, and it does not sync from a server. Search is for recent things; export is for everything. It offers no legal hold or e-discovery.',
      'If one of those is a deal-breaker, the comparison pages in these docs cover the alternatives fairly, including when Slack’s own paid plans are the simpler answer.',
    ],
  },
];
