---
slug: /mongodb
---

# MongoDB

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Configure the document adapter {#configure-mongodb}

Add `io.github.acwilan:laravel4j-mongodb` at the
[installed preview version](installation.md). For local development set
`MONGODB_URI=mongodb://127.0.0.1:27017` and
`MONGODB_DATABASE=task_documents`. Use the MongoDB driver's URI options
for TLS, server selection timeouts, or an `authSource` that differs from
the application database. Supply credentials through your secret store.
The [CRUD fixture][test] exercises MongoDB 8.0.

## Map BSON explicitly {#map-bson}

Create `MongoDocuments.from(environment)` once and close it at
application shutdown. Call `repository("notes", mapper)` with a custom
`DocumentMapper<T>`. Its `write` method maps fields into BSON. The
repository manages `_id` as an `ObjectId`, and your `read` method
receives it in the stored document.

`insert` returns the assigned ID. `find` returns an empty optional
for an absent document, and `replace` and `delete` report whether they
matched or removed an existing document. Replacement sends the entire
mapped document, so include every field you want to keep.
The repository exposes synchronous, ID-based CRUD. Manage collection
indexes, aggregation, or multi-document transactions through the MongoDB
driver where needed. Flyway migrations in the Tasks starter apply to its
relational database.

[test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/mongodb/src/test/java/io/github/acwilan/laravel4j/mongodb/MongoDocumentsTest.java
