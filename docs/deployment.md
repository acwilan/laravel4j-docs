---
slug: /deployment
---

# Deploy a packaged application

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

Build the generated Tasks app with Java 25, Node.js 24, and npm. Use the
[preview installation guide](installation.md) to install the matching
framework artifacts and the [testing guide](testing.md) to check a clean
build before deploying.

## Build and configure the release {#build-the-release}

From the generated app directory, run:

```sh
./mvnw package
```

For an app named `demo`, deploy `target/demo.jar` to both the web and worker
services. Maven bundles the frontend assets into the JAR. The runtime needs
Java 25 and access to its services. Provide the following settings through
the process supervisor or secret store.

| Setting | Production configuration |
| --- | --- |
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | Point at the application's PostgreSQL database with deployment-specific credentials. Size `DB_POOL_SIZE` against the connection budget for all replicas. |
| `APP_URL` | Set the public HTTPS origin used for account links, such as `https://tasks.example.test`. |
| `HTTP_HOST`, `HTTP_PORT` | Keep the web listener on loopback for a proxy on the same host. Use a private interface or a container listener reachable by the proxy when they run separately. |
| Queue and mail settings | Give producers and workers the same [queue backend configuration](queue-workers.md#choose-a-backend). Configure an [SMTP relay](mail.md) when account email is needed. |

Terminate HTTPS at a reverse proxy and restrict direct access to the app
listener. Confirm account links and session behavior through that public
origin. See the [starter's deployment instructions][starter] for the
environment variables and process behavior.

## Apply migrations and supervise both processes {#run-web-and-worker}

Run the packaged migrator once per release with deliberate access to the target
database. Review [migration status and validation](migrations.md) before
cutover. If a release runs old and new processes concurrently, keep schema
and queued payload changes compatible with both. Start the new processes
after migration succeeds:

```sh
java -jar target/demo.jar migrate
```

Run each of the following commands as an independent service. The web example
assumes a proxy on the same host.

```sh
java -jar target/demo.jar serve --host 127.0.0.1 --port 8080
```

```sh
java -jar target/demo.jar queue:work
```

Restart both services on release so each loads the new artifact and settings.
Send SIGTERM and allow time for Jetty and providers to close and for the worker
to finish its current poll or job and acknowledge it. A forced stop can leave
a job reserved until its lease expires. Use the
[pinned background jobs sample][sample] to rehearse dispatch, failure, and
retry with a local database. See [worker operations](queue-workers.md#operate-workers)
for the lease and inspection commands.

## Probe the web service {#probe-the-web-service}

From a host that can reach the listener, check each endpoint:

```sh
curl --fail-with-body --include http://127.0.0.1:8080/health/live
curl --fail-with-body --include http://127.0.0.1:8080/health/ready
```

Both return JSON with a single `status` field and `Cache-Control: no-store`.
Liveness returns HTTP 200 and `"live"` when the app handles the request.
Readiness returns HTTP 200 and `"ready"` when the web process can borrow and
validate a PostgreSQL connection. It returns HTTP 503 and `"unavailable"`
when the readiness check fails. Configure the proxy to withdraw an unready
instance from traffic. A live instance with a database outage can recover
when the database returns.

The [Tasks web provider][web] registers these routes explicitly. Readiness
covers its configured database connection. Check schema changes through the
migrator and watch queue progress independently. The worker exposes no HTTP
listener. See [observability](observability.md) for signals to monitor after
cutover.

[starter]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/README.md#deploy-the-packaged-app
[web]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/WebProvider.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/README.md
