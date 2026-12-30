# ScopeCheck

**English** | [Polski](README.pl.md)

A client picks a project type and features, answers a few questions and gets a scope, an hour range and a starting price. A project can also be described in free text. Everything runs in the browser, in Polish and English.

**Demo:** https://scope-check.jyn.com.pl

## How the estimate works

- Hours are in `src/core/catalog.ts`, sources in [docs/pricing.md](docs/pricing.md)
- An unanswered question raises only the upper bound
- The starting price is the lower bound at 100 PLN net per hour, with minimums in `src/core/project.ts`
- Text recognition is keyword based: precision 1.00, recall about 0.9 on 46 sample briefs; CI requires 0.95 and 0.8

## Embedding

`?embed=<page address>&lang=pl&theme=dark` hides the header and footer and talks to the host page with `postMessage` (`scope-check:ready`, `:submit`, `:close`, `:theme`). Allowed origins are in `src/embed.ts`.

## Installation

Requires Node.js 22 or newer.

```bash
git clone https://github.com/jynq/jyn-scope-check.git
cd jyn-scope-check
npm install
npm run dev
```

## Checks and build

```bash
npm test
npm run eval
npm run build
```

To add a feature, add an entry to `src/core/catalog.ts` and a sample brief to `src/core/__tests__/briefs.ts`. Pushes to `main` are published to GitHub Pages. Space Grotesk font: OFL (`src/fonts/OFL.txt`).
