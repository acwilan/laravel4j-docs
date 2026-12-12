---
slug: /transactions
---

# Transactions

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Keep related writes on one connection {#transaction-scope}

Use `Database.sql()` for standalone statements. For related writes on one
database, call `Database.transaction(work)` and use the callback's
`DSLContext` throughout. If a repository participates, pass that context
explicitly. Calling `database.sql()` inside the callback can acquire a
different pooled connection and let those writes escape the rollback.

Returning normally commits the callback's work. Let a failure that should
abort the operation propagate out of the callback. A transaction covers one
database connection. Coordinate changes across databases or external services
at the application level.

## Verify checkout and rollback {#checkout-rollback}

In [`Orders.java`, `checkout`][orders], the PostgreSQL sample inserts the
order, decrements stock with a `stock >= quantity` predicate in the update,
and inserts an order line. The guarded update keeps concurrent checkouts
from reserving more stock than is available. When it affects zero rows, the
method throws and the initial order insert rolls back.

Follow the [database sample walkthrough][sample] to migrate and seed an
empty database. Checkout two pencils to reduce stock from five to three.
Then try to checkout 99 pencils under a fresh reference. The command exits
with an insufficient-stock error, stock stays at three, and you can reuse
that reference. Run `bash verify.sh` in the sample directory for the
PostgreSQL 18 integration tests.

[orders]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/java/example/database/Orders.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/README.md
