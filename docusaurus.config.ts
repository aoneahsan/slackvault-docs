import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { OTHER_PLATFORMS } from './src/data/platforms';
import sitePages from './plugins/site-pages';
import localPaths from './plugins/local-paths';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import reactApart from './plugins/react-apart';
import {lightCode} from './plugins/light-code';

/** One URL form for this host (SA-P26): GitHub Pages with `trailingSlash: true`, so every address ends in a slash. */
const SITE_URL = 'https://slackvault-docs.aoneahsan.com';
const PRODUCT_URL = 'https://slackvault.aoneahsan.com';

/**
 * The publisher graph every page carries (fleet standard): the owner as one Person across every Zaions site (profiles
 * from projects-finalization-record/ecosystem/owner-profile.json, 2026-11-27), Zaions, this docs site, and SlackVault
 * with its real offer ($0, src/data/pricing.ts in the product repo). Never a canonical here: the theme emits one
 * per page.
 */
const PUBLISHER_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://aoneahsan.com/#person',
      name: 'Ahsan Mahmood',
      alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
      url: 'https://aoneahsan.com',
      jobTitle: 'Founder and developer, Zaions',
      worksFor: { '@id': 'https://zaions.com/#organization' },
      sameAs: [
        'https://aoneahsan.com',
        'https://zaions.com',
        'https://github.com/aoneahsan',
        'https://www.linkedin.com/in/aoneahsan',
        'https://www.npmjs.com/~aoneahsan',
        'https://www.upwork.com/freelancers/aoneahsan',
        'https://orcid.org/0009-0006-2311-8687',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://zaions.com/#organization',
      name: 'Zaions',
      url: 'https://zaions.com',
      logo: 'https://zaions.com/assets/logos/zaions-mark.png',
      founder: { '@id': 'https://aoneahsan.com/#person' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'SlackVault Documentation',
      url: `${SITE_URL}/`,
      inLanguage: 'en',
      description:
        'Setup guides and reference for SlackVault: create the Slack app, connect your own Firebase project, load the extension, then sync, search and export.',
      publisher: { '@id': 'https://zaions.com/#organization' },
      about: { '@id': `${PRODUCT_URL}/#software` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PRODUCT_URL}/#software`,
      name: 'SlackVault',
      url: `${PRODUCT_URL}/`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web; Chrome, Edge or Brave (browser extension, loaded unpacked)',
      image: `${SITE_URL}/img/social-card.png`,
      description:
        'Copies the Slack messages, threads and reactions your plan still returns into a Firebase project you own, through a read-only browser extension, then lets you search and export them.',
      author: { '@id': 'https://aoneahsan.com/#person' },
      publisher: { '@id': 'https://zaions.com/#organization' },
      offers: { '@type': 'Offer', name: 'Forever Free', price: '0', priceCurrency: 'USD', url: `${PRODUCT_URL}/pricing` },
    },
  ],
};

// ---------------------------------------------------------------------------
// SlackVault — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Product site: https://slackvault.aoneahsan.com
// ---------------------------------------------------------------------------

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  title: 'SlackVault Docs',
  tagline: 'Your team’s messages, kept in a database you own.',
  favicon: 'img/favicon.svg',

  // Production URL: GitHub Pages `gh-pages`, custom domain in static/CNAME.
  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'slackvault-docs',

  onBrokenLinks: 'throw',
  // baseUrl is '/', so the "wrong baseUrl" banner never applies; it only put a third-party link in the home HTML.
  baseUrlIssueBanner: false,
  onBrokenAnchors: 'warn',

  // One sitemap and one feed alternate, the theme colour, and one JSON-LD publisher graph. No canonical here.
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'alternate', type: 'application/rss+xml', title: 'SlackVault Docs: new and changed guides', href: `${SITE_URL}/feed.xml` },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'SlackVault Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: 'SlackVault Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#32582A' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify(PUBLISHER_GRAPH),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // GitHub Pages 301s `/x` to `/x/` and serves `x/index.html`; `false` would 404 every slashed link (SA-P26).
  trailingSlash: true,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  customFields: { pageCount: { id: gaMeasurementId } },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal files docs/MANUAL-TASKS.md and docs/PACKAGES.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/slackvault-docs/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          // Google reads only lastmod: the day the page's words changed (front matter or git), never the build day.
          changefreq: null,
          priority: null,
          lastmod: 'date',
        },
      } satisfies Preset.Options,
    ],
  ],

  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts'],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    sitePages,
    localPaths,
    // Retired comparison guides keep their old address working.
    ['@docusaurus/plugin-client-redirects', { redirects: [{ from: '/compare/backupery-for-slack-export', to: '/compare/' }] }],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      { name: 'description', content: 'Documentation for SlackVault — a zero-cost Slack backup and archive platform. Connect Slack, sync to your own Firebase, then search and export. Maintained by Ahsan Mahmood.' },
      { name: 'keywords', content: 'slack backup, slack archive, slack export, slack message backup, slack workspace backup, slack data backup, firebase slack backup, slack export tool, self-hosted slack backup, browser extension slack backup, slackvault' },
      { name: 'author', content: 'Ahsan Mahmood' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'SlackVault Docs' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'SlackVault',
      logo: {
        alt: 'SlackVault logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/getting-started/quick-start',
          label: 'Quick Start',
          position: 'left',
        },
        {
          to: '/about-the-author',
          label: 'Author',
          position: 'right',
        },
        {
          type: 'dropdown',
          label: 'Get SlackVault',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get SlackVault',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'New and changed guides', to: '/feed' },
            { label: 'Installation', to: '/getting-started/installation' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'FAQ', to: '/faq' },
            { label: 'Moving to SlackVault', to: '/compare' },
            { label: 'White-label & licensing', to: '/white-label' },
          ],
        },
        {
          title: 'Product',
          items: [
            { label: 'SlackVault web app', href: `${PRODUCT_URL}/` },
            { label: 'Pricing', href: `${PRODUCT_URL}/pricing` },
            { label: 'Download the extension', href: `${PRODUCT_URL}/install` },
            { label: 'Features', href: `${PRODUCT_URL}/features` },
          ],
        },
        {
          title: 'Built by Ahsan Mahmood',
          items: [
            { label: 'About the developer', to: '/about-developer' },
            { label: 'aoneahsan.com', href: 'https://aoneahsan.com/' },
            { label: 'The SlackVault project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.slackvault' },
            { label: 'More from Zaions', to: '/ecosystem' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/aoneahsan' },
            { label: 'GitHub', href: 'https://github.com/aoneahsan' },
            { label: 'npm packages', href: 'https://www.npmjs.com/~aoneahsan' },
          ],
        },
      ],
      // Fleet credit: the product's name, made by the Zaions team; the copyright belongs to the product.
      copyright: `SlackVault — developed with love by the Zaions team · © ${new Date().getFullYear()} SlackVault`,
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'javascript', 'yaml', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
