# Packages — SlackVault docs

Last Updated: 2026-12-03

Node 26.14.0 (`.nvmrc`, `engines.node >=26.14.0`), Yarn 4.19.0 (`packageManager`), node-modules linker,
`npmMinimalAgeGate: 0`. Upgraded with `npx -y npm-check-updates -u`, latest stable. This file is excluded from the
published site (`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `@docusaurus/preset-classic`, `@docusaurus/theme-mermaid` | ^3.10.2 | runtime | Site generator, docs and theme, Mermaid diagrams |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting themes |
| `react`, `react-dom` | ^19.3.1 | runtime | UI runtime |
| `@docusaurus/module-type-aliases`, `@docusaurus/types` | ^3.10.2 | dev | Types for `@site/*`, `@theme/*` and the config |
| `@types/react`, `@types/react-dom` | ^19.3.3 / ^19.3.0 | dev | React types |
| `typescript` | ~7.0.2 | dev | `yarn typecheck`; no typescript-eslint or Capacitor here, so the fleet's 6.0 pin does not apply |

## Notes

- The build runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG loads through the `eval` package,
  which copies every global and touches Node 26's disabled `localStorage`. Re-check on each Docusaurus minor; drop the
  flag when a build without it prints nothing.
- Yarn reports 32 unsatisfied peer relationships inside Docusaurus 3.10.2 and its Algolia autocomplete dependency tree.
  The app itself provides React, React DOM and MDX; the upstream packages omit peer declarations between their own
  transitive packages. Typecheck and the Docusaurus build pass without warnings. Recheck on the next Docusaurus/Algolia
  release; do not silence peer validation or add unused application dependencies to mask transitive metadata.
- Browserslist data was refreshed to `caniuse-lite` 1.0.30001829; the build no longer warns about stale browser data.

## History

- 2026-12-03: Node 26.14, Yarn 4.19 and React types 19.3.3. Immutable install, typecheck, zero-warning build and
  production audit pass. The exact built home, introduction and browser-extension guide rendered at 1440 and 390 px
  with no page errors or horizontal overflow. Preview ports 5966/5965 are now unique and registered.
- 2026-11-16: Node 26.13.1 pin (`.nvmrc` added, `engines.node` was `>=18.0.0`). `ncu -u` found every dependency already
  at latest stable. Typecheck and build green on Node 26.13.1.
