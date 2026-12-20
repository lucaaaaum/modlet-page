// /llms.txt (https://llmstxt.org): a Markdown summary of modlet for language
// models, with an index of the English documentation. The pages' titles and
// descriptions come from their frontmatter in modlet's docs/, so the index
// follows the documentation the site was built with.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { APIRoute } from 'astro';
import { docsDir, docsPath } from '../../docs-site/source.mjs';
import { sidebar } from '../../docs-site/sidebar.mjs';
import { latestVersion, links } from '../data/project';
import { languages, locales, defaultLocale, localePath } from '../i18n';
import en from '../i18n/locales/en';

/** A frontmatter field, from the simple `key: value` lines modlet's pages use. */
function field(markdown: string, key: string): string {
  const frontmatter = /^---\n([\s\S]*?)\n---/.exec(markdown)?.[1] ?? '';
  const value = new RegExp(`^${key}:\\s*(.+)$`, 'm').exec(frontmatter)?.[1] ?? '';
  return value.trim().replace(/^(['"])(.*)\1$/, '$2');
}

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;

  const sections = sidebar.map(({ labels, pages }) => {
    const entries = pages.map((page) => {
      const markdown = readFileSync(resolve(docsDir, 'en', `${page}.md`), 'utf8');
      return `- [${field(markdown, 'title')}](${url(docsPath('en', page))}): ${field(markdown, 'description')}`;
    });
    return `## ${labels.en}\n\n${entries.join('\n')}`;
  });

  const translations = locales
    .filter((l) => l !== defaultLocale)
    .map((l) => `- ${languages[l].name}: [landing page](${url(localePath(l))}), [documentation](${url(docsPath(l))})`);

  const body = `# modlet

> ${en.meta.description}

modlet is an HTTP API, written in Go and released under the MIT license. A platform registers a report (a post, a listing, a message, a user) with \`POST /reports\`, in whatever shape it already stores it. An LLM agent reviews it, calls the platform's own MCP servers for context, and the verdict comes back in a signed \`report.reviewed\` webhook. Reports and jobs are kept in PostgreSQL. The latest release is ${latestVersion}; it runs as a single Linux binary or as a NixOS module.

- Source: ${links.repository}
- Releases: ${links.releases}

${sections.join('\n\n')}

## Other languages

The landing page and the documentation are also in:

${translations.join('\n')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
