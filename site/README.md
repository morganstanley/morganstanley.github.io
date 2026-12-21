# morganstanley.github.io

The Morgan Stanley open source site, built with [Docusaurus](https://docusaurus.io).

## Local development

Requires Node 26 and npm 12 (see `/.nvmrc`).

```shell
cd site
npm install
npm start          # dev server with live reload at http://localhost:3000
npm run build      # production build in site/build
npm run serve      # serve the production build
```

## Where things live

| Path | What it is |
|---|---|
| `content/hero.mdx`, `featured-projects.mdx`, `partnerships.mdx` | The homepage blocks, assembled by `src/pages/index.js` |
| `content/contribute-hero.mdx` | The Contribute page hero |
| `content/contribute/*.md(x)` | Contribute pages, served at `/contribute/<file>/` and ordered by `order` in their frontmatter |
| `static/` | Files served as-is, such as `images/` and the `/morphir/` redirect |
| `src/components/` | The Morgan Stanley shortcodes: `Hero`, `Section`, `Article`, `Card*`, `CardCollection`, `ButtonLink`, `Example` |
| `src/theme/` | Docusaurus overrides: global shortcode registration and the footer |
| `src/css/custom.css` | Brand styles |
| `plugins/docs-index.js` | Lists Contribute pages and their headings for the Contribute index |

Shortcodes are available in every `.mdx` file without importing them.

Pushes to `main` build the site and deploy `site/build` to the `gh-pages` branch.
