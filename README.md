# Laravel4j documentation

The Laravel4j documentation is a Docusaurus site served at
`/laravel4j-docs/`. Use Node.js 24 and npm.

```sh
npm ci
npm start
```

Guides live in `docs/`. Edit `sidebars.mjs` to organize them. Search indexes
the guides during the build and serves the index from the same site.

Use the [parity map](editorial/parity-map.md) to find a topic’s owner and
planned destination. The [editorial conventions](editorial/conventions.md)
cover URLs, example verification, and the preview and release editions.

## Build and preview

```sh
npm run build
npm run serve
```

After dependency installation, the build can run with outbound networking
disabled. Publish the contents of `build/` under `/laravel4j-docs/`. The Java
API link expects separately generated Javadoc alongside the guides at
`/laravel4j-docs/api/`.

## Browser verification

```sh
npx playwright install chromium
DOCS_API_FIXTURE=1 npm run build
npm run test:browser
```

The fixture stands in for Javadoc to verify the API link against the built
site. Run the regular build command before publishing.
