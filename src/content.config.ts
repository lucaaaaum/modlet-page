import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { docsDir, docsId } from '../docs-integration/source.mjs';

// modlet's documentation, read from its repository's docs/ folder. Each
// docs/<code>/<page>.md becomes the entry Starlight serves at /<code>/docs/<page>/,
// and English at /docs/<page>/.
export const collections = {
  docs: defineCollection({
    loader: glob({
      base: docsDir,
      pattern: '[a-z][a-z]/[a-z0-9-]*.md',
      generateId: ({ entry }: { entry: string }) => docsId(entry),
    }),
    schema: docsSchema(),
  }),
};
