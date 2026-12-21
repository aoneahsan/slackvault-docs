---
id: faq
title: Frequently asked questions
sidebar_label: FAQ
sidebar_position: 5
description: "SlackVault questions and answers: security and privacy, where your archive is stored, what it costs, what it supports and how it behaves from day to day."
keywords: [slackvault faq, slack backup privacy, slack backup cost, firebase free tier]
---

# Frequently asked questions

## Security & privacy

### Is my Slack data secure?

Yes. Your data is stored in **your** Firebase project — SlackVault never sees, stores, or has
access to it. The extension runs entirely in your browser, and data transfers happen directly
between your browser and Slack / Firebase.

### Who can access my backed-up data?

Only you, and anyone you grant Firebase access to. Since the data lives in your own Firebase
project, you control access through Firebase's security rules. SlackVault operators cannot access
your Firebase project.

### What happens to my Slack credentials?

Your Slack OAuth token is stored locally in your browser's extension storage, and never sent to a SlackVault server. The token has **read-only** permissions — it cannot
modify your Slack workspace.

### Do you collect analytics on my Slack content?

No. Slack message content is never used for analytics. The product website may use standard,
blockable web analytics, but your archived Slack content is not analyzed.

### What if SlackVault disappears?

Your messages are safe. Because they're stored in **your** Firebase, you keep full access even if SlackVault
stops existing. You can export it any time, and it's in standard formats (JSON / Firestore) that any
tool can read.

## Data storage

### Where is my data stored?

In your personal Firebase Firestore database. During setup you provide your own Firebase config, and
all messages, users, channels, and file metadata go directly there. SlackVault has no database of
your messages.

### What about file attachments?

File **metadata** is stored in Firestore. When file copying is switched on in our extension build, each file uploads to our file storage with public visibility: a hard-to-guess link that anyone holding it can open. It isn't private storage, and it isn't your Firebase project or Google Drive. Where copying is off, your archive keeps the file's details and Slack's link, which works only while Slack serves that file.

### How much data can I store?

Firebase's free Spark plan includes ~1 GiB of Firestore storage — roughly 500,000 messages. If you
need more, Firebase's pay-as-you-go Blaze plan is about $0.18/GiB/month.

### Can I delete my backed-up data?

Yes, completely. You have full control over your Firebase project — delete individual messages,
entire channels, or everything. SlackVault also offers a "Delete All Data" option that removes its
collections from your Firebase.

### Does SlackVault modify data in Slack?

Never. SlackVault only has read permissions; the OAuth scopes it requests are strictly read-only.

### What happens to deleted Slack messages?

Once a message is backed up it stays in your Firebase even if the original is deleted from Slack —
SlackVault captures the state at sync time. You can manually delete it from your backup if you want.

## Cost

### Is SlackVault really free?

Yes. There's no charge for the extension, website, or OAuth service. The only potential cost is
from your own Firebase project (the free tier is usually enough).

### How can it be free if it costs money to run?

A zero-server architecture: the extension runs in your browser, OAuth is a Cloudflare Worker (free
tier), the website is on Cloudflare Pages (free tier), and your messages go to **your** Firebase. The
operator's compute cost is effectively zero.

### Are there hidden costs?

No hidden costs. The only variable is your own Firebase usage — a very large workspace (100K+
messages) or very frequent syncing could exceed the free tier. You can monitor usage in the Firebase
console.

## Features & usage

### Which Slack plans are supported?

All of them: Free, Pro, Business+, and Enterprise Grid. How far back you can back up depends on your
Slack retention settings, not on SlackVault.

### Can I back up channels I'm not a member of?

No. You can only back up channels you have access to. Private channels require membership — a Slack
API limitation for privacy.

### How often does SlackVault sync?

You choose: manual only, every 6 hours, every 12 hours, or daily. The first sync captures all
history; later syncs are incremental.

### Can I sync multiple workspaces?

Yes. Each workspace stores data in a separate collection in your Firebase, keyed by workspace ID.
Connect as many as you like from the same extension.

### Does it back up threads and reactions?

Yes — full thread support including all replies, and all emoji reactions with user attribution.
Thread relationships are preserved.

### Can I search old messages?

Yes, within limits. Search covers the most recent messages you have synced, up to 50 results per query,
and narrows by channel, person and date. Older messages stay readable channel by channel and in every
export; search is for finding a recent thread, not for e-discovery across the whole archive.

### What export formats are available?

JSON (full data + metadata), CSV (tabular for spreadsheets), and HTML or Markdown (readable
conversation logs). Export a single channel or your entire backup.

---

Still stuck? See the [troubleshooting](/guides/browser-extension#troubleshooting) section, or reach
the author at [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com).
