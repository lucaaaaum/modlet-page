// Where modlet's documentation comes from: the docs/ folder of the modlet
// repository, one folder per language (docs/en, docs/pt, …).
//
// In CI the deploy workflow checks out the latest modlet release into
// ./modlet, so the documentation always matches the version on the page.
// Locally, clone modlet there too, or point MODLET_DOCS at any docs/ folder.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const docsDir = resolve(process.env.MODLET_DOCS ?? 'modlet/docs');

if (!existsSync(resolve(docsDir, 'en'))) {
  throw new Error(
    `modlet's documentation was not found in ${docsDir}. ` +
      'Clone modlet into ./modlet (git clone --depth 1 https://github.com/lucaaaaum/modlet modlet) ' +
      'or set MODLET_DOCS to its docs/ folder.',
  );
}

/**
 * The URL path of a documentation page. English is served at /docs/, the
 * other languages at /<code>/docs/, like the landing page's / and /<code>/.
 * @param {string} locale
 * @param {string} page file name without .md; index is the language's home
 */
export function docsPath(locale, page = 'index') {
  const root = locale === 'en' ? '/docs/' : `/${locale}/docs/`;
  return page === 'index' ? root : `${root}${page}/`;
}

/** Collection id of docs/<locale>/<page>.md, which Starlight serves at that id. */
export function docsId(file) {
  const m = /^([a-z]{2})\/([a-z0-9-]+)\.md$/.exec(file);
  if (!m) throw new Error(`Unexpected documentation file: ${file}`);
  return docsPath(m[1], m[2]).slice(1, -1);
}
