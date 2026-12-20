# modlet-page

The landing page of [modlet](https://github.com/lucaaaaum/modlet), served at <https://modlet.lucasrenato.com>.

Built with [Astro](https://astro.build), with [Svelte](https://svelte.dev) for the interactive parts.

```sh
nix develop      # or `direnv allow`, with `use flake` in .envrc
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).

## Translations

The page is served in ten languages: English at `/`, and the others under their code (`/pt/`, `/zh/`, `/ar/`, …). Each one is a file in `src/i18n/locales/`, typed against `en.ts`, so a missing or extra string fails `npx astro check`. Arabic and Urdu are laid out right to left.

The examples' human text is translated as well (`src/i18n/examples/`); their JSON keys and enum values stay in English, since they are the API.
