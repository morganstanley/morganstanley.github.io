import fs from 'node:fs/promises';
import path from 'node:path';
import GithubSlugger from 'github-slugger';

// Pulls the top-level headings out of a Markdown/MDX file, with the same
// anchor ids Docusaurus generates, so index pages can link to sections the way
// the Gatsby site's tableOfContents did. Uses the highest heading level found
// (## if any, otherwise ###), skipping fenced code blocks.
function extractHeadings(source) {
  const lines = source.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  const found = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) found.push({ level: m[1].length, text: m[2] });
  }
  const top = Math.min(...found.map((h) => h.level));
  const slugger = new GithubSlugger();
  return found
    .map((h) => {
      // Docusaurus slugs every heading, so keep the slugger in step with it.
      const explicit = /\{#([^}]+)\}$/.exec(h.text);
      const text = h.text.replace(/\s*\{#[^}]+\}$/, '').replace(/[`*_]/g, '');
      const id = explicit ? explicit[1] : slugger.slug(text);
      return { ...h, text, id };
    })
    .filter((h) => h.level === top)
    .map(({ text, id }) => ({ text, id }));
}

// Exposes the pages of every docs instance (title, description, permalink and
// headings) as global data, so index pages and shortcodes can list them
// anywhere. Replaces the Gatsby site's GraphQL queries.
export default function docsIndexPlugin(context) {
  return {
    name: 'docs-index',
    async allContentLoaded({ allContent, actions }) {
      const docsPlugins = allContent['docusaurus-plugin-content-docs'] ?? {};
      const index = {};
      for (const [pluginId, content] of Object.entries(docsPlugins)) {
        index[pluginId] = await Promise.all(
          content.loadedVersions.map(async (version) => ({
            name: version.versionName,
            label: version.label,
            isLast: version.isLast,
            docs: (
              await Promise.all(
                version.docs
                  .filter((doc) => doc.slug !== '/')
                  .map(async (doc) => {
                    const file = path.join(context.siteDir, doc.source.replace(/^@site\//, ''));
                    return {
                      title: doc.title,
                      description: doc.description,
                      permalink: doc.permalink,
                      position: doc.sidebarPosition ?? Number.MAX_SAFE_INTEGER,
                      headings: extractHeadings(await fs.readFile(file, 'utf8')),
                    };
                  })
              )
            ).sort((a, b) => a.position - b.position),
          }))
        );
      }
      actions.setGlobalData(index);
    },
  };
}
