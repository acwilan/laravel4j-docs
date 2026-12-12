---
slug: /generators
---

# Code generators

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Scaffold a Java class {#scaffold-a-class}

Use the framework CLI to [create the project](./installation.md) and the packaged Tasks app to generate source inside it. After `./mvnw package`, run from the directory containing the project's POM:

```sh
java -jar target/demo.jar make:controller example.tasks.http.HealthController
java -jar target/demo.jar make:middleware example.tasks.http.RequestTrace
java -jar target/demo.jar make:provider example.tasks.extension.HealthProvider
java -jar target/demo.jar make:test example.tasks.http.HealthControllerTest
```

Use your app's JAR name. Qualified class names determine package directories under `src/main/java` or `src/test/java`. A simple name uses `example.tasks`. The starter's [`SourceGenerator`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/SourceGenerator.java) validates class names and preserves existing files if a destination is already present. These commands need the project files and Java runtime. They can run with the database offline.

Register the controller in [routing](./routing.md), attach middleware where it applies, and add the provider to the explicit [provider list](./package-extensions.md). Implement the generated test and remove its `@Disabled` annotation when it has assertions. Rebuild to compile the new classes.

[`SourceGeneratorTest`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/SourceGeneratorTest.java) checks the destination, generated declaration, invalid names, and preservation of edited source.
