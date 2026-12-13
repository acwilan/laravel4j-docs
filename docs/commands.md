---
slug: /commands
---

# Application commands

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Run a command from the packaged app {#run-a-command}

The Tasks starter uses Picocli commands in [`example.tasks.Main`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/Main.java). From a generated project's directory, package the app with `./mvnw package`. Substitute your generated app name for `demo` in the JAR path:

```sh
java -jar target/demo.jar --help
java -jar target/demo.jar help serve
java -jar target/demo.jar serve --host 127.0.0.1 --port 8081
```

The first two commands show root and command help. The third serves the app on loopback with flags overriding `HTTP_HOST` and `HTTP_PORT`. Running the JAR without arguments also starts the server. The Tasks server needs its configured database for application data. Help can run without a database.

## Add a command to the starter {#add-a-command}

Use a Picocli `@Command` method in `Main` and declare its named options and positional inputs with `@Option` and `@Parameters`. Give each parameter a help label and call an application service from the command. Tasks uses exit code 0 for help or success, 1 for operational failures, and 2 for usage errors.

Test argument parsing and exit codes with the [`CommandsTest`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/test/java/example/tasks/CommandsTest.java) pattern. See [Prompts](./prompts.md) for interactive inputs and [Scheduling](./scheduling.md) for running commands on a schedule.
