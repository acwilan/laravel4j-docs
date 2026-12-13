import {themes} from 'prism-react-renderer';

const baseUrl = '/laravel4j-docs/';

export default {
  title: 'Laravel4j',
  tagline: 'Documentation for Java web applications',
  url: 'https://acwilan.github.io',
  baseUrl,
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  staticDirectories: process.env.DOCS_API_FIXTURE ? ['static', 'tests/fixtures'] : ['static'],
  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.mjs',
      },
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local', {
      hashed: 'filename',
      docsRouteBasePath: '/',
      indexBlog: false,
      indexPages: false,
      searchResultContextMaxLength: 60,
    }],
  ],
  themeConfig: {
    navbar: {
      title: 'Laravel4j',
      items: [
        {type: 'docSidebar', sidebarId: 'guide', label: 'Guide', position: 'left'},
        {href: 'https://github.com/acwilan/laravel4j-samples', label: 'Samples', position: 'left'},
        // Javadoc is published as a separate static artifact.
        {
          type: 'html',
          value: `<a class="navbar__link java-api-link" href="${baseUrl}api/">Java API</a>`,
          position: 'left',
        },
      ],
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
      additionalLanguages: ['java'],
    },
  },
};
