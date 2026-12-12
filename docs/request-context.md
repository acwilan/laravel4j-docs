---
slug: /request-context
---

# Request context

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Carry correlation metadata {#carry-metadata}

Each HTTP request starts with an empty `ExecutionContext`. In middleware,
derive a snapshot with `ExecutionContext.current().with(key, value)` and
call the downstream handler inside the snapshot's `call` scope. The
`with` method returns a new immutable snapshot. Read metadata with
`current().get(key)`. On scope exit, including an exception, the previous
binding is restored. The [context fixture][fixture] exercises scope and
propagation.

Capture the snapshot and use `wrap` when submitting a `Runnable` to an
ordinary executor. [Concurrency](concurrency.md) captures the current context
for its own tasks. Synchronous [event listeners](events.md) see the caller's
binding.

## Cross a process boundary {#cross-process-boundary}

For a [queued job](queues.md), include an allowlisted correlation ID in the
payload. The worker can bind a fresh snapshot from that ID around the handler.
This also works after restarts and retries because the ID travels with the
job. Keep credentials, request objects, and authorization decisions out of
the payload. A missing context value is an empty optional.

[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ExecutionContextTest.java
