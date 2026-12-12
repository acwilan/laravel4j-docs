---
slug: /events
---

# Application events

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Register and dispatch listeners {#register-listeners}

Create one application-owned `EventBus` and pass it to producers and
listener registration code. During startup, call `listen(EventType.class,
listener)` for each concrete event class. Dispatch an instance after the
application action succeeds. Class matching is exact, so register each
subtype explicitly. The [event fixture][fixture] covers matching, listener
order, and failure propagation.

Listeners run synchronously in registration order on the dispatching thread.
The first exception reaches the caller and stops the remaining listeners.
Earlier side effects can already have happened. Dispatch after committing if
listeners must see committed data. If committing and recording work must be
atomic, use a [PostgreSQL queue](queues.md#dispatch-a-job) in the same transaction.
Listeners shared by concurrent requests or jobs must be thread-safe.

An event bus belongs to one JVM and requires no service. Use a
[queue](queues.md) for durable work across JVMs and [broadcasting](broadcasting.md)
for delivery to connected browsers.

[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/EventBusTest.java
