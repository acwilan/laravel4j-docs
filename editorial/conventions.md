# Editorial conventions

## Organize guides around developer tasks

[Laravel PHP 13.x](https://laravel.com/php/docs/13.x/installation) separates
onboarding and architecture from day-to-day HTTP work, security,
persistence, testing, and optional integrations. It also links to a
dedicated API reference. Use that grouping as a navigation reference.
Write Laravel4j explanations from the version-matched source, tests,
starter templates, and framework guides. Describe Java APIs, required
wiring, supported backends, and observable failure behavior using
Laravel4j terminology.

Use the [parity map](parity-map.md) to choose a canonical guide and
coordinate its sample and API reference. The guide explains a task and its
prerequisites. The sample contains the runnable project. Javadoc owns
signatures and API contracts. Link to those sources from the guide.

## Keep URLs stable

- Use lowercase kebab-case topic names, an explicit Docusaurus `slug` for
  each new guide, and the site's trailing slash. Map paths are relative to
  the site base `/laravel4j-docs/`. Keep the existing landing page at `/`
  and preserve `/installation/`, `/routing/`, `/middleware/`, and
  `/inertia/`.
- Keep paths independent of sidebar ordering, page titles, source file
  names, and example implementation details. Keep the same topic path in
  each edition. Archived editions may add an edition prefix.
- Use explicit kebab-case IDs for section anchors that other pages link
  to. Preserve published paths and anchors or provide redirects and update
  inbound links before removing them. Keep `/api/` as the current Java
  reference entry point and link to generated class pages once available.
- Add guide links to the site when their destinations exist. Until then,
  link to the owning issue in contributor material.

## Write and verify Java examples

1. Check out the framework revision identified by the edition and open
   the API implementation, its tests, and the applicable starter. Confirm
   the package names, supported wiring, defaults, and failure behavior.
2. Use Java 25 and the checked-in Maven wrapper. Show imports and
   dependencies for complete examples. Name the file and enclosing
   method or class for an excerpt and link to its full source at an exact
   framework or sample commit. Use explicit route registration and
   constructor injection where the framework does. Use placeholder values
   in configuration and deterministic local fakes or disposable test
   services for credential-dependent examples.
3. Build and execute the exact snippet in its sample, starter, or test
   fixture. Check the documented result with a test or the stated command
   and expected output. Verify relevant failures, such as a denied access,
   rollback, or retry. Use the module's Maven tests for focused examples
   and follow the [framework verification guide][development] for any
   required service matrix or integration profile.
4. For preview starter instructions, run `./mvnw install` at the pinned
   source revision and generate a fresh project outside the checkout.
   Use the same Maven repository in both projects. Follow the generated
   README for runtime and service requirements. For the Tasks browser
   flow, use Node.js 24, PostgreSQL 18, `./mvnw verify -Pfeature-tests`,
   and `npm run test:browser`. Run the applicable generated-app checks
   for variants with different prerequisites.
5. In the guide PR, record the framework SHA, sample SHA if applicable,
   commands, service prerequisites, and results. Record gaps as pending
   verification. Build the docs with `npm run build` and check new links,
   including guide anchors and Javadoc links against the assembled site
   when the reference is available.

## Preview and release editions

**Preview · framework commit
[`36e38095e0b6dd4eff305f9cee8780077f360d18`][pin]**

The initial edition targets this exact framework source revision. Use this
label and commit link on the edition landing page, and expose the edition
label throughout its guides. Source, test, and template links use that
SHA. Preview installation builds the checkout locally because a mutable
snapshot coordinate alone cannot identify the binaries. The publish
workflow reads [`framework-commit.txt`](../framework-commit.txt) to build the
reference from the same revision. When advancing the pin, update that file,
recheck affected guides, examples, and Javadoc, and publish the new revision
together.

Switch the default edition to **Laravel4j vX.Y.Z** after all of these
checks pass:

1. The release tag resolves to the documented source commit. The
   documented Maven modules resolve at that version from Maven Central
   with a clean local Maven repository, and the matching verified
   launcher is available in the GitHub release.
2. From a clean environment, use those published artifacts to generate,
   build, migrate where applicable, run, and test the documented starter
   variants. Exercise the upgrade instructions on representative existing
   projects. Record the supported runtimes and the verification results.
3. Verify guide examples and runnable sample revisions against the
   release artifacts. Build Javadoc from the tag, assemble it alongside
   the guides, and verify the published links. Publish the release
   edition, upgrade notes, and reference together. Keep an archived
   edition identifiable by its release tag or preview commit.

The publication and launch checks are owned by
[docs #11](https://github.com/acwilan/laravel4j-docs/issues/11) and
[docs #12](https://github.com/acwilan/laravel4j-docs/issues/12).

[pin]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[development]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/docs/development.md
