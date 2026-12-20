// The documentation links between pages with relative paths
// (reports.md#lifecycle), which work on GitHub and in the wiki. On the site,
// rewrite them to the page's URL in the same language.
import { visit } from 'unist-util-visit';
import { docsPath } from './source.mjs';

export function mdLinks() {
  return (tree, file) => {
    const locale = /\/([a-z]{2})\/[a-z0-9-]+\.md$/.exec(file.path ?? '')?.[1];
    if (!locale) return;
    visit(tree, 'link', (node) => {
      const m = /^(?:\.\/)?([a-z0-9-]+)\.md(#.*)?$/.exec(node.url);
      if (m) node.url = docsPath(locale, m[1]) + (m[2] ?? '');
    });
  };
}
