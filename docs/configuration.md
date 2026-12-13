---
slug: /configuration
---

# Configuration

**Preview · [framework commit `36e3809`][revision]**

Set environment variables in the shell or process supervisor that starts the
generated application. To use a local environment file, have your launcher
export its variables before starting Java. Supply credentials through the
deployment environment and keep them out of the project.

## Set the HTTP address and port {#http}

All starters default to `HTTP_HOST=127.0.0.1` and `HTTP_PORT=8080`.
From a built API project, run the app on another local port.

```sh
HTTP_PORT=8081 java -jar target/demo-api.jar
```

Request `http://127.0.0.1:8081/api/status` in a second terminal. The
[Java-only entry point][minimal] reads both values directly. In React and
Vue Tasks, the explicit `serve --host` and `--port` options override the
environment. Tasks accepts ports from 0 to 65535, with 0 asking the OS to
allocate a port.

## Connect Tasks to PostgreSQL {#postgresql}

React and Vue use the following defaults with the included [Compose file][compose].

| Variable | Local default | Purpose |
| --- | --- | --- |
| `DB_URL` | `jdbc:postgresql://127.0.0.1:5432/laravel4j` | JDBC database URL |
| `DB_USER` | `laravel4j` | Local Compose database role |
| `DB_PASSWORD` | `laravel4j` | Disposable local Compose password |
| `DB_POOL_SIZE` | `10` | Maximum server connections, a positive integer |

If port 5432 is already taken, set `POSTGRES_PORT` for Compose and export a
matching JDBC URL for the migration and server processes. From a built React
Tasks project:

```sh
POSTGRES_PORT=55432 docker compose up -d --wait
export DB_URL=jdbc:postgresql://127.0.0.1:55432/laravel4j
java -jar target/demo-react.jar migrate
java -jar target/demo-react.jar
```

Migration commands use the URL, user, and password. Keep them pointed at the
same database when starting the server. For a separate test or deployment
database, supply all three values for that environment.

## Configure account email {#account-email}

Tasks builds email links from `APP_URL`, which defaults to
`http://127.0.0.1:8080`. Set it to the origin users open in their browser,
including the port if it differs from the protocol default. Use the public
HTTPS origin in a deployment.

For local email, start the included fake inbox with
`docker compose --profile mail up -d` and open
[Mailpit](http://127.0.0.1:8025/). The starter defaults to
`SMTP_HOST=127.0.0.1`, `SMTP_PORT=1025`, and
`MAIL_FROM=tasks@example.test`. To configure an authenticated relay, supply
`SMTP_USERNAME` and `SMTP_PASSWORD` through the environment and enable
`SMTP_STARTTLS=true`. See the [Tasks README][tasks] for the email and queue
settings.

## Read typed settings in Java {#typed-settings}

The Tasks [`Settings` record][settings] uses [`Environment`][environment]
to parse process values before its providers start. A default applies when a
variable is absent. A required value rejects missing or blank input.
Conversion errors name the variable and omit its supplied value. An invalid
`DB_POOL_SIZE`, for example, stops the server during configuration. The
[`EnvironmentTest.convertsAnOverrideToTheRequestedType`][environment-test]
fixture supplies a port override using a fixed map.

```java
var environment = new Environment(Map.of("APP_PORT", "9000"));
int port = environment.getOrDefault("APP_PORT", "8080", Integer::parseInt);
```

The test returns `9000`. The Tasks starter reads the process environment
and passes settings to its [providers](application-lifecycle.md#providers)
during startup.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[minimal]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/minimal/Main.java
[compose]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/compose.yaml
[tasks]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/README.md
[settings]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/Settings.java
[environment]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/Environment.java
[environment-test]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/EnvironmentTest.java
