---
slug: /database-connections
---

# Database connections

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Configure a connection {#configure-a-connection}

Add `io.github.acwilan:laravel4j-database` at the
[installed preview version](installation.md) and the JDBC driver for your
engine. Create a [Database][database] at startup and inject it into repositories.
It owns a HikariCP pool, exposes a jOOQ context through `sql()` and a JDBC
data source through `dataSource()`. Close it when the application stops.

The Tasks starter uses `DatabaseSettings.postgres(environment, defaults)` to
read `DB_URL`, `DB_USER`, and `DB_PASSWORD` with application-supplied defaults.
Its server reads `DB_POOL_SIZE` separately and defaults to 10. For a local
PostgreSQL connection, use a URL such as
`jdbc:postgresql://127.0.0.1:5432/orders` and supply the user and password
through your environment.

## Select a named database {#named-connections}

Give [DatabaseConnections][registry] an explicit default name and a map of
names to settings and pool sizes. Load settings for `reporting` with
`DatabaseSettings.named(environment, "reporting")`. It reads the required
`DB_REPORTING_URL` and optional `DB_REPORTING_USER` and `DB_REPORTING_PASSWORD`
which default to empty strings. Names start with a lowercase ASCII letter
and may include lowercase letters, digits, and underscores.

Use `connection()` for the default and `connection("reporting")` for the
named database. Each pool opens on first use. An unknown name fails at lookup.
Closing the registry closes all its opened pools. Budget connections across
all pools and application instances.

## Match the driver and SQL dialect {#compatibility}

The [compatibility fixture][matrix] runs migrations, CRUD, and a rollback
against the following engines. Choose migrations and queries for your engine.

| JDBC URL prefix | Driver artifact | jOOQ dialect | Fixture and application requirements |
| --- | --- | --- | --- |
| `jdbc:postgresql:` | `org.postgresql:postgresql` | `POSTGRES` | PostgreSQL 18. Add Flyway's `flyway-database-postgresql` for migrations. Tasks uses PostgreSQL-specific SQL. |
| `jdbc:sqlite:` | `org.xerial:sqlite-jdbc` | `SQLITE` | Embedded SQLite via JDBC. Use an absolute file path so pooled connections share the file. Writes serialize. Flyway support comes from `flyway-core`. |
| `jdbc:mysql:` | `com.mysql:mysql-connector-j` | `MYSQL` | MySQL 8.4. Use InnoDB and `flyway-mysql`. DDL can implicitly commit. |
| `jdbc:mariadb:` | `org.mariadb.jdbc:mariadb-java-client` | `MARIADB` | MariaDB 11.4. Use InnoDB and `flyway-mysql`. DDL can implicitly commit. |
| `jdbc:sqlserver:` | `com.microsoft.sqlserver:mssql-jdbc` | `DEFAULT` | SQL Server 2022. Use `flyway-sqlserver`. jOOQ Open Source uses generic SQL, so provide server-specific syntax where needed, including pagination. |

Run the [PostgreSQL database sample][sample] for a pooled connection, Flyway
migration, and checkout. See [transactions](transactions.md) for the scope
of an atomic write.

[database]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/main/java/io/github/acwilan/laravel4j/database/Database.java
[registry]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/main/java/io/github/acwilan/laravel4j/database/DatabaseConnections.java
[matrix]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/test/java/io/github/acwilan/laravel4j/database/DatabaseConnectionsTest.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/README.md
