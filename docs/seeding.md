---
slug: /seeding
---

# Seeding

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Populate an empty development database {#seed-a-database}

Run [migrations](migrations.md) before inserting seed data. Use stable
keys and a transaction when several rows make up one fixture. The
PostgreSQL database sample inserts a product before inserting the example
order and line. In [`Orders.java`, `seed`][orders], each insert uses the
matching unique key with `onConflict(...).doNothing()`. A rerun keeps
existing rows and current inventory intact.

On a fresh sample database, run `migrate`, `seed` twice, and `list`
using the [database sample commands][sample]. Expect one example order
line and five pencils in stock. Treat seed data as development or test
data and use a database dedicated to that environment.

## Seed a Tasks account {#seed-tasks}

After migrating and registering a local account, run
`java -jar target/demo.jar db:seed --no-interaction owner@example.test`
with the generated JAR name and that account's email. The command reads
the same database settings as the server. It fails if the account is
missing. [`DemoSeeder.java`, `seed`][seeder] creates two deterministic
tasks for the selected owner in one transaction. Repeating the command
preserves edits and recreates deleted demo tasks.

[orders]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/java/example/database/Orders.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/README.md
[seeder]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/DemoSeeder.java
