---
slug: /migrations
---

# Migrations

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Add a versioned migration {#add-a-migration}

Place Flyway scripts in `src/main/resources/db/migration` and use names
such as `V1__create_order_tables.sql`. Add the next versioned file when
changing a deployed schema so the checksums of applied scripts remain
valid. Use migrations written for the target engine and include its
[driver and Flyway support](database-connections.md#compatibility).

A standalone app can configure Flyway with `database.dataSource()` and
call `load().migrate()` on the configuration. See the `migrate` case in
[`DatabaseApp.java`, `run`][app]. To exercise that command, follow the
[database sample][sample] against an empty PostgreSQL 18 database. Its
integration tests migrate each fixture schema before seeding and running
queries.

## Inspect the Tasks schema history {#tasks-commands}

From a generated Tasks application, build the packaged app with
`./mvnw package`. Run these commands against the same PostgreSQL database
the server uses. Replace `demo.jar` with your generated JAR name.

```sh
java -jar target/demo.jar migrate:status
java -jar target/demo.jar migrate:validate
java -jar target/demo.jar migrate
```

Status reports the version, Flyway state, and description. Validate checks
the packaged files against recorded history and allows pending migrations.
A checksum mismatch or connection failure returns exit code 1. Run
`migrate` to apply pending scripts before starting the new application
version. For named connections, select each database and supply Flyway with
that connection's data source and the locations for its schema.

[app]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/java/example/database/DatabaseApp.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/README.md
