---
slug: /factories
---

# Factories

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Build reusable fixtures {#build-fixtures}

Keep fixture defaults in a small application-owned Java record or class.
In the PostgreSQL Tasks starter, [`TaskFactory.java`, `forOwner`][factory]
starts with an owner ID, a title, a generated UUID, and an incomplete
task. `completed()`, `withId(id)`, and `createdAt(timestamp)` return
copies with one fixture value changed. Use fixed IDs and timestamps when
repeatability matters.

## Persist with the caller's transaction {#persist-fixtures}

Use `create(transaction)` when a collision should fail the test. The
Tasks [seeder](seeding.md) uses `createIfMissing(transaction)` for
reruns. It inserts the creation record only when the task insert
succeeds and a timestamp was supplied. Both rows use the caller's
transaction and require the migrated Tasks schema and an existing owner.

The [Tasks integration fixture][test] verifies the seed command against
PostgreSQL, including a rerun after an edit and a deletion.

[factory]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/TaskFactory.java
[test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/TasksIT.java
