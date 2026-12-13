---
slug: /search-indexing
---

# Search and indexing

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Choose a search backend {#choose-a-backend}

`SearchIndex` in `laravel4j-database` stores searchable text under a
stable record ID. Use ASCII letters, digits, hyphens, and underscores
for IDs. Call `upsert` to replace indexed text and `delete` when its
source record goes away.

| Backend | Setup | Behavior and limits |
| --- | --- | --- |
| `PostgresSearchIndex` | Copy the [search schema][schema] into a Flyway migration and construct the adapter with a PostgreSQL `DSLContext` and index name. | Uses English PostgreSQL full-text search and a GIN index. Pass the callback context to update the projection atomically with its source row on the same connection. The [integration fixture][pg] uses PostgreSQL. |
| `MeilisearchIndex` | Provision an index with primary key `id` and searchable attribute `text`. Supply a Java `HttpClient`, base URI, index name, API key, and timeout. Use HTTPS for remote services. | The key needs search, document writes and deletes, and task reads for the index. The adapter waits for mutation tasks and surfaces failure, cancellation, or timeout. Page depth is bounded by `pagination.maxTotalHits`. The [HTTP fixture][meili] uses a local fake. |

## Read ranked results {#read-results}

Call `search(query, page, size)` with a one-based page and a size from
1 to 100. A blank query browses the index. Use `hasNext()` to offer
another page. Load the current records by the returned IDs, authorize
them, and preserve their ranked order. Stale or inaccessible records can
shorten the page. Send only fields the search service is allowed to store.

## Keep the index current {#update-the-index}

Backfill existing records and arrange for creates, updates, and deletes
to refresh the projection. For asynchronous updates,
[`IndexingJob.handler`][job] takes a lookup that returns the current
document by ID. Each retry reloads the current record and deletes the
document if the source is absent. With a PostgreSQL queue, enqueue the ID
using the same transaction as the source write. For an external queue
use a durable outbox when an update must survive a crash after commit.

Serialize work for each ID so a late write based on an older read cannot
replace a newer projection. Set the worker lease above the time needed
to load the record and perform the index operation.

[schema]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/database/src/main/resources/io/github/acwilan/laravel4j/database/search/postgres.sql
[pg]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/database/src/test/java/io/github/acwilan/laravel4j/database/search/PostgresSearchIndexTest.java
[meili]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/database/src/test/java/io/github/acwilan/laravel4j/database/search/MeilisearchIndexTest.java
[job]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/database/src/main/java/io/github/acwilan/laravel4j/database/search/IndexingJob.java
