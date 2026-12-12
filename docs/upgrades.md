---
slug: /upgrades
---

# Upgrades

**Preview · [framework commit `27ba2d7`][revision]**

Preview releases can change documented APIs. Pin the version in your app and
keep a record of the exact framework commit for source-built previews. The
[framework upgrade policy][policy] adopts Semantic Versioning for documented
APIs and CLI commands from 1.0.0.

## Update an existing app {#update-app}

1. Create an upgrade branch in your app. Review the target release notes or
   the changes between the two preview commits for Java API, dependency,
   configuration, and migration changes.
2. Update `<laravel4j.version>` in the app's `pom.xml` when moving to a new
   version. It controls the framework dependency versions and, in Tasks, the
   imported framework POM. For a source-built preview, install the target checkout and build the app
   with the same local Maven repository. When two commits share a snapshot
   version, use a dedicated local repository for the target to keep builds
   reproducible. For a tagged version, first confirm [the published artifacts](installation.md#tagged-release)
   are available.
3. Apply any required application changes. To adopt updates from the starter,
   generate a scratch project with the target launcher and your starter
   variant, then compare its POM, configuration, source, and tests with your
   app. Apply the relevant changes to your existing files.

## Verify the upgrade {#verify-upgrade}

For a Java-only app, run `./mvnw verify`, start the packaged JAR, and check the
[starter's endpoint](starter-kits.md#java-only) and any routes you added.

For Tasks, back up the database and rehearse against a disposable copy with
representative data. Keep applied Flyway migration files intact and add a new
versioned migration for schema changes. Build the app, inspect and validate the
migration history, then apply pending migrations. This example uses the
`demo-react` JAR. Set the [database environment](configuration.md#postgresql)
to the test database before running the commands.

```sh
./mvnw verify
java -jar target/demo-react.jar migrate:status
java -jar target/demo-react.jar migrate:validate
java -jar target/demo-react.jar migrate
./mvnw verify -Pfeature-tests
npx playwright install chromium
npm run test:browser
```

Validation can succeed with pending migrations. If it reports a checksum
mismatch, compare the packaged SQL with the applied migration before
proceeding. After migrating, start the new JAR and confirm existing
application data loads. If upgrading from a Tasks app that predates task
ownership, unowned rows remain hidden until assigned to a registered account
with the [starter's `assign-task` command][assignment].

For deployment, run migrations against the intended database before starting
the new web and worker processes. Keep the previous JAR and exercise database
recovery on the test copy. Switching JARs alone leaves applied migrations in
place.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[policy]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/docs/application-guide.md#api-stability-and-upgrades
[assignment]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/README.md#assign-tasks-from-an-older-installation
