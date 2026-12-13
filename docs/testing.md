---
slug: /testing
---

# Application testing

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

Use fast JUnit tests for input, settings, and application logic. Run HTTP feature
tests for routes and persistence, then use Chromium for behavior that depends on
the Inertia client and browser. The generated [Tasks starter](starter-kits.md)
contains all three layers.

## Run the generated test suites {#run-the-suites}

Follow [preview installation](installation.md) to install the pinned framework
with Java 25 and generate a fresh React Tasks app named `demo`. Both projects
must use the same local Maven repository. Install Node.js 24 with npm on your
build machine. From the generated app directory, start its PostgreSQL 18 test
database and run the suites:

```sh
docker compose up -d --wait
./mvnw verify -Pfeature-tests
java -jar target/demo.jar migrate
npx playwright install chromium
npm run test:browser
docker compose down
```

`./mvnw test` runs the fast Java tests. The `feature-tests` profile runs the
`*IT` classes with Maven Failsafe against the packaged JAR. Use
`./mvnw verify -Pfeature-tests -Dit.test=TasksIT` to focus on the Tasks feature
suite. Run from a machine with working Docker Compose or point `DB_URL`,
`DB_USER`, and `DB_PASSWORD` at a disposable PostgreSQL 18 instance. The feature
test role needs permission to create schemas. If you change the Compose host
port with `POSTGRES_PORT`, use the same port in `DB_URL`.

## Exercise routes over HTTP {#http-tests}

Build a fixture around the behavior you want to test. The framework's
[`ApplicationTest`][http] shows short tests that start embedded Jetty on
loopback with port `0`, send requests with Java's HTTP client, and close the
application when the test ends. Assert the status, headers, and response body
at the HTTP boundary.

In the generated app, [`TasksIT`][tasks] starts the packaged application and
uses [`InertiaTestClient`][client] to keep cookies and make Inertia requests.
Use the same client for login, a mutation, and the redirected visit when
they form a single flow. Cover validation, missing CSRF tokens, and access
from a second account alongside the successful request.

## Isolate database tests {#database-tests}

`TasksIT` creates and migrates a fresh PostgreSQL schema per test and drops
it at teardown. Register an owner in that schema before creating owned tasks
with the starter's [task factory](factories.md). Use explicit fixture data and
assert the stored outcome where it matters. For example, the rollback case
checks that a task disappears from storage when recording its creation fails.
Server requests use their own connections, so a transaction opened by the test
client cannot roll back the server's writes.

## Check the browser flow {#browser-tests}

The [Playwright config][playwright] starts the packaged app on loopback, using
port `18080` unless `PLAYWRIGHT_PORT` is set. Its database is the configured
application schema, so run `migrate` before the browser suite even after the
isolated Java tests pass. Use Playwright's `expect` to assert the visible
result of a navigation or edit. The starter covers deferred props and partial
reloads through the Inertia client. For a standalone browser run, package the
JAR first with `./mvnw package`. On Linux, use
`npx playwright install --with-deps chromium` if system dependencies are missing.

See the [framework contributor guide][development] for the full generated-app
sequence and optional backend suites. Before releasing, run the
[packaged readiness checks](deployment.md#probe-the-web-service).

[http]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java
[tasks]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/TasksIT.java
[client]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/InertiaTestClient.java
[playwright]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/playwright.config.ts
[development]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/docs/development.md#verify-a-fresh-generated-app
