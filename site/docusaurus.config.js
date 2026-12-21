// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

const siteTitle = 'Morgan Stanley Open Source Software';

/**
 * Translate the Gatsby frontmatter so content files move over unchanged:
 * `order` becomes `sidebar_position`.
 */
async function parseFrontMatter(params) {
  const result = await params.defaultParseFrontMatter(params);
  const fm = result.frontMatter;
  if (fm.order !== undefined && fm.sidebar_position === undefined) {
    fm.sidebar_position = fm.order;
  }
  return result;
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: siteTitle,
  tagline: siteTitle,
  favicon: 'images/icon.png',
  url: 'https://morganstanley.github.io',
  baseUrl: '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',

  markdown: {
    parseFrontMatter,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // The Contribute section: content/contribute/*.md(x) at /contribute/<file>/.
        docs: {
          path: 'content/contribute',
          routeBasePath: 'contribute',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
        sitemap: { changefreq: 'weekly' },
      }),
    ],
  ],

  plugins: ['./plugins/docs-index.js'],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: ['contribute'],
        docsDir: 'content/contribute',
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: false,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', disableSwitch: true },
      metadata: [{ name: 'description', content: siteTitle }],
      navbar: {
        logo: {
          alt: 'Morgan Stanley Logo',
          src: 'images/logo-black.png',
          href: '/',
          target: '_self',
          width: 267,
        },
        items: [
          { to: '/', label: 'Home', position: 'right', activeBaseRegex: '^/$' },
          { to: '/contribute/', label: 'Contribute', position: 'right', activeBaseRegex: '^/contribute/' },
          { type: 'search', position: 'right' },
        ],
      },
      prism: {
        theme: {
          ...prismThemes.dracula,
          plain: { ...prismThemes.dracula.plain, backgroundColor: '#002b51' },
        },
      },
    }),
};

export default config;
