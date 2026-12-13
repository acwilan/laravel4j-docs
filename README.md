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
`/laravel4j-docs/api/`. The build fails on broken links and anchors.

## Coverage audit

```sh
python3 .github/scripts/audit-coverage.py
```

Reconciles the [parity map](editorial/parity-map.md) guide paths against the
published guides and checks that every guide identifies the framework revision
pinned in `framework-commit.txt`. The deploy workflow runs it on every push
and pull request.

## Browser verification

```sh
npx playwright install chromium
DOCS_API_FIXTURE=1 npm run build
npm run test:browser
```

The fixture stands in for Javadoc to verify the API link against the built
site. Run the regular build command before publishing.

## Publish to GitHub Pages

The [deploy workflow](.github/workflows/deploy.yml) builds the guides, checks
out the exact framework revision recorded in
[framework-commit.txt](framework-commit.txt), generates the aggregate Javadoc
from that revision, and publishes `build/` with the Java reference under
`/api/` to the default project URL
`https://acwilan.github.io/laravel4j-docs/`. It runs on pushes to `main` and
manual dispatches, then verifies the deployed homepage, search index, API
index, and a deep class link.

Set the repository's Pages publishing source to **GitHub Actions** for the
deployment to run. To advance the preview pin, update `framework-commit.txt`
and recheck the affected guides and the Javadoc links before publishing.
