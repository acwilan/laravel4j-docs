---
slug: /prompts
---

# Command prompts

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Collect missing command inputs {#collect-inputs}

The Tasks starter includes a package-local [`Prompts`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/Prompts.java) helper for Picocli commands such as `db:seed` and `assign-task`. `Main` supplies a line reader when `System.console()` is available. The command passes the argument value, label, question, interactive setting, and parser to `required`.

An explicit value goes through the parser immediately. In interactive mode, missing inputs trigger a question and invalid answers print the validation error before the next attempt. End-of-input cancels the command as a usage error. Without a console, supply all required arguments explicitly.

## Run without interaction {#run-without-interaction}

Pass `--no-interaction` or `-n` to the relevant command in automation, even when a terminal is attached. For example, `java -jar target/demo.jar db:seed --no-interaction owner@example.test` supplies the seeder's owner email. The actual seed operation requires the Tasks database.

[`CommandsTest`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/CommandsTest.java) uses a scripted reader to check invalid answers, end-of-input, and noninteractive execution without invoking a database command successfully.
