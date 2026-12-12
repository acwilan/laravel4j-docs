---
slug: /concurrency
---

# Concurrency

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Run independent calls in parallel {#run-a-batch}

Use `Concurrency.run(tasks, parallelism, timeout)` for bounded fan-out of
independent `Callable` tasks. It uses virtual threads in the same JVM and
requires no service. Set a positive concurrency limit and a positive timeout
for the entire batch, including tasks waiting to start. Each task sees the
caller's captured [execution context](request-context.md), and results are
returned in submission order.

A task failure reaches the caller as `ExecutionException`. The overall
deadline raises `TimeoutException`, and interruption raises
`InterruptedException`. Each case requests interruption of unfinished tasks.
Cancellation is cooperative, so set timeouts on external clients and make
tasks responsive to interruption. A completed side effect remains committed
even if another task fails. The [concurrency fixture][fixture] exercises result
ordering, context, failure, and cancellation.

Use [queues](queues.md) for work that needs durable retry and
[processes](processes.md) for external executables.

[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ConcurrencyTest.java
