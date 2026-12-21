# AGENTS.md

This file provides guidance to coding agents working with code in this repository.

## What this is

The landing page of [modlet](https://github.com/lucaaaaum/modlet), an open-source Go API that moderates content with an LLM agent. It is a static [Astro](https://astro.build) site, with [Svelte 5](https://svelte.dev) (runes) for the interactive islands, served by GitHub Pages at <https://modlet.lucasrenato.com>. The domain's DNS is on Cloudflare; the custom domain is set in the repository's Pages settings, so there is no `CNAME` file.

## Development

The Nix flake's dev shell brings Node (`nix develop`, or `direnv allow` with `use flake` in `.envrc`). When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

The documentation is a second Astro build (see below), with its own dev server: `npm run dev:docs` serves it at <http://localhost:4322/docs/>, beside the landing page on 4321 (it passes `--ignore-lock`, so `astro dev stop` and `status` only see the landing page's server; run it as a background task). In development the landing page's Docs link leads nowhere, since only the built site has both.

Its pages are not in this repository: they are read from the `docs/` folder of modlet, and the documentation doesn't build without them. Clone modlet into `./modlet` (gitignored), or point `MODLET_DOCS` at a `docs/` folder, such as a modlet branch you are writing documentation on:

```sh
git clone --depth 1 https://github.com/lucaaaaum/modlet modlet
```

Before calling a change done:

```sh
npx astro check                           # landing page types, including every locale against en.ts; 0 errors and 0 warnings
npx astro check --config docs.config.mjs  # documentation types; 0 errors and 0 warnings
npm run build                             # both builds: 10 landing pages in dist/, 110 documentation pages in dist/docs/
```

For visual changes, look at the page rather than trusting the code: headless Firefox can take screenshots of the dev server (`firefox --headless -no-remote -profile <empty dir> --window-size=1440,2000 --screenshot out.png http://localhost:4321/pt/`). Check a desktop and a phone width (390px), a right-to-left locale (`/ar/`) and the dark theme (a profile whose `user.js` sets `ui.systemUsesDarkTheme` to 1).

## Layout

- `src/pages/index.astro` (English, at `/`) and `src/pages/[lang]/index.astro` (every other locale) both render `src/components/Home.astro`, which composes the sections.
- `src/layouts/Base.astro` holds the design tokens (`--accent`, `--surface`, `--muted`, …) for the light and dark themes. Use the tokens; don't hard-code colours in components.
- `src/data/project.ts` holds the repository links and the modlet version (see below). `src/data/examples.ts` builds the examples' requests, MCP tool calls and reviews from each locale's texts.
- `src/components/SequenceDiagram.svelte` is the "How it works" diagram; `ExamplesCarousel.svelte`, `CodeTabs.svelte` and `ThemeToggle.svelte` are the other islands. Everything else is a static `.astro` component.
- `src/components/Logo.astro` and `public/favicon.svg` hold modlet's icon (teal `#007D9C` square, white mark). The original SVGs, icon and logo in colour and white, are in `public/brand/`.

## Translations

The page is served in ten languages: English at `/`, and the others under their code (`/pt/`, `/zh/`, `/ar/`, …), listed in `src/i18n/languages.ts`.

GitHub Pages can't read `Accept-Language`, so `/` redirects in the browser: an inline script in `src/layouts/Base.astro`, on the English page only, sends the reader to the language they last chose in the picker (`localStorage` `locale`, set by `LanguagePicker.astro`), or else to the first of `navigator.languages` the page is served in, by primary subtag (`pt-BR` → `/pt/`). Choosing English in the picker keeps them on `/`. The other locales never redirect, and crawlers, which read English, stay on `/`, the `x-default`.

- Each locale's interface strings are a file in `src/i18n/locales/`, typed against `en.ts`, so a missing or extra string fails `npx astro check`. Any new string goes into all ten files.
- The examples' human text (notes, titles, messages, tool results, review summaries) is translated too, one file per locale in `src/i18n/examples/`. JSON keys and enum values (`positive`, `scam`, …) stay in English, because they are the API.
- Protocol names in the diagram (`POST /reports`, `report.reviewed`, `2xx`, …) and code samples stay untranslated.
- Arabic and Urdu are right to left. Use logical CSS properties (`inset-inline-start`, `margin-inline`, `border-inline-*`) and mirror directional icons under `[dir='rtl']`.

## The "How it works" diagram

A sequence diagram with four lanes: your platform, modlet, the LLM provider and your MCP servers. Only modlet is coloured (`--accent`); the other three stay neutral grey. Each of the nine steps is one message between lanes, explained in the side panel.

- One JavaScript clock (`requestAnimationFrame`) drives the highlighted row, the travelling dot and the panel, so they can't drift apart. Don't move any of it back to independent CSS animations.
- Each step lasts 7.5 s (`STEP_MS`), and the dot takes the whole step to cross its arrow, so it arrives as the panel moves on. The text of a step is about 30 words, so if readers can't finish, raise it towards 10 s.
- Hovering with a mouse freezes everything where it is; keyboard focus pauses it too, but a mouse click doesn't leave it paused. Clicking a row, or the panel's previous/next arrows, jumps to that step. It also stops when scrolled off screen and doesn't move the dot under `prefers-reduced-motion`.

## Search engines and link previews

- `public/robots.txt` lets every crawler in, AI assistants' included, and points to both sitemaps: the landing page's (`@astrojs/sitemap` in `astro.config.mjs`, with each locale's hreflang) and Starlight's own in `/docs/`.
- `src/layouts/Base.astro` gives every locale a canonical URL, hreflang alternates, OpenGraph and Twitter tags, and a schema.org `SoftwareApplication` (JSON-LD) built from the release in `src/data/project.ts`.
- The link preview image, `public/og.png` (1200×630), is shared by the landing page and the documentation and has no words to translate. It is drawn from `scripts/og-image.html`, whose comment has the command that redraws it.
- `src/pages/llms.txt.ts` writes `/llms.txt`: a Markdown summary of modlet and an index of the English documentation, with each page's title and description taken from its frontmatter in modlet's `docs/`.

## Version and deploy

- `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, on manual runs and once a day (06:17 UTC).
- The modlet version shown on the page is never written by hand: `src/data/project.ts` fetches the latest release of `lucaaaaum/modlet` from the GitHub API at build time (with `GITHUB_TOKEN` in CI), and takes the self-host download link from that release's `x86_64-linux` asset. In CI a failed lookup fails the build, so a stale version is never deployed; locally, without network, it falls back to `v0.1.0` with a warning.
- modlet's release workflow runs this deploy when it publishes a latest release (its `landing` job, with the `LANDING_DEPLOY_TOKEN` secret: a fine-grained token with Actions: write on this repository only). The daily build is the fallback if that call fails.

## Documentation

modlet's documentation is served by [Starlight](https://starlight.astro.build) on this site: English at `/docs/`, the other languages at `/docs/<code>/`. Starlight takes a page's language from the first segment of its path, so it can't live under `/docs` inside the landing page's build: it is a separate build, `docs.config.mjs` with `base: '/docs'` and its sources in `docs-site/`, written into `dist/docs/` after the landing page (`npm run build`). Keep it that way rather than moving the languages in front of `/docs`.

- The Markdown lives in modlet's repository, in `docs/<code>/<page>.md`, which also feeds modlet's GitHub wiki (English only). Write and fix documentation there, not here.
- `docs-site/source.mjs` finds that folder and maps each file to its page; `docs-site/content.config.ts` loads it as Starlight's `docs` collection; `docs-site/md-links.mjs` turns the pages' relative links (`reports.md#lifecycle`) into site URLs in the same language.
- `docs.config.mjs` holds the Starlight setup: the ten locales (English as the root locale) and the sidebar. The sidebar's groups, their translated labels and their pages are in `docs-site/sidebar.mjs`, which `/llms.txt` reads too. Starlight looks those labels up by each locale's `lang` (`pt-BR`, `zh-Hans`), not by its code. A new page in modlet needs an entry there.
- `docs-site/styles/docs.css` gives the documentation the brand's teal and fonts, and keeps code left to right in Arabic and Urdu.
- The nav and footer link to the documentation in the page's language (`docsPath` in `src/i18n/languages.ts`).
- The deploy checks out modlet's latest release, so the documentation always describes the version shown in the footer. A release without `docs/` fails the build: the first one with it is v0.2.0.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
