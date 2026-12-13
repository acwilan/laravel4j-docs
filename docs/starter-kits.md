---
slug: /starter-kits
---

# Starter kits

**Preview · [framework commit `36e3809`][revision]**

Every starter requires JDK 25 and includes a Maven wrapper, README, and
`AGENTS.md`. Use the launcher from [Installation](installation.md#preview-launcher)
and run the generation command in the directory where you want the new project.
Omit `--starter` to choose React. For a published release, install the
[CLI wrapper](installation.md#tagged-release) and run `laravel4j new …` in
place of `java -jar "$launcher" new …`.

| Starter | Choose it for | Additional requirements | First page or endpoint |
| --- | --- | --- | --- |
| `react` | Authenticated Tasks with Inertia and React | Node.js 24 with npm, PostgreSQL 18 | `/tasks` |
| `vue` | Authenticated Tasks with Inertia and Vue | Node.js 24 with npm, PostgreSQL 18 | `/tasks` |
| `server-rendered` | HTML rendered on the server with FreeMarker | None | `/` |
| `api` | A small JSON service | None | `/api/status` |
| `ai` | A local agent example with a scripted model | None | `/api/demo` |

## Run Tasks with React or Vue {#tasks}

Choose one generation command.

```sh
java -jar "$launcher" new demo-react --starter react
java -jar "$launcher" new demo-vue --starter vue
```

Enter the generated directory. The example below uses the React app name.
The included Compose file starts PostgreSQL 18. If you already have a
PostgreSQL 18 database, use its [connection settings](configuration.md#postgresql)
and skip the Compose command.

```sh
cd demo-react
docker compose up -d --wait
./mvnw verify
java -jar target/demo-react.jar migrate
java -jar target/demo-react.jar
```

For Vue, use `demo-vue` for the directory and JAR basename. Open
[Tasks](http://127.0.0.1:8080/tasks), register a local account, and create a
task. Maven builds the frontend and bundles its assets into the executable
JAR. The generated [Tasks README][tasks] identifies the Java routes, frontend
pages, and Flyway migrations you can change.

After stopping the app, use `docker compose down` to stop its database.
The named volume retains your local data. Run one variant at a time with the
default HTTP and PostgreSQL ports.

## Run a Java-only starter {#java-only}

Choose one generation command.

```sh
java -jar "$launcher" new demo-web --starter server-rendered
java -jar "$launcher" new demo-api --starter api
java -jar "$launcher" new demo-ai --starter ai
```

Build and run from the generated project. For the API or AI starter, substitute
`demo-api` or `demo-ai` in the commands below.

```sh
cd demo-web
./mvnw verify
java -jar target/demo-web.jar
```

- **Server-rendered.** Open [the welcome page](http://127.0.0.1:8080/).
  Add templates under `src/main/resources/views/` and register routes in
  `src/main/java/example/app/Routes.java`. [Template README][web]
- **API.** Request `/api/status` for `{"status":"ok"}`.
  [Template README][api]
- **AI.** Request `/api/demo` for a prompt and a scripted reply. The fake
  provider runs without an API key or an external model service. See [Generate the AI starter](ai-agents.md#ai-starter) for the
  expected response. [Template README][ai]

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[tasks]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/README.md
[web]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/server-rendered/README.md
[api]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/api/README.md
[ai]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/ai/README.md
