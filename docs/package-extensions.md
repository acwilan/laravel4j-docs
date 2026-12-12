---
slug: /package-extensions
---

# Package extensions

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Mount an extension in the application {#mount-an-extension}

A reusable Maven library can depend on `io.github.acwilan.laravel4j:laravel4j-core` and expose a public `ServiceProvider`. Implement `register()` for setup and `boot(Router)` to mount routes. Take application configuration and dependencies through the provider constructor. The consuming application declares the library in its POM, constructs the provider, and passes it to `Application.start` in the explicit provider list.

For a starter example, [`GreetingProvider`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/extension/GreetingProvider.java) has no external dependencies and mounts `GET /extensions/greeting` during boot. [`Main`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/Main.java) adds the instance to the provider list. Start the configured Tasks app and request that path to see the plain-text greeting. The [`ApplicationTest`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java) fixture covers the register and boot lifecycle without the Tasks database.

Keep the extension's routes and configuration requirements explicit. If a provider needs a database or remote client, the application supplies its settings and owns its lifecycle. See [Application lifecycle](./application-lifecycle.md) for provider order and shutdown.
