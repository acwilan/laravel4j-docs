---
slug: /scheduling
---

# Scheduling

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Register and run due work {#run-due-work}

Register entries with unique names, five-field Unix cron expressions, and an
explicit `ZoneId`. In the Tasks starter, configure entries in
`configureSchedule` in [Main.java][main]. An action can run an application
command or dispatch a job. Keep dispatch brief, and run a
[worker](queue-workers.md) to handle the queued work.

Invoke the Tasks app's `schedule:run` once per minute with cron or a service
timer. Use absolute paths and supply the same environment as your application
commands. The command evaluates only the current minute, runs due actions in
registration order, and reports failures. It continues after an action
exception and exits with status 1 if any action failed. Missed minutes are
skipped. A repeated local minute during a daylight saving transition occurs
twice. Choose UTC for a fixed cadence.

## Coordinate multiple schedulers {#prevent-overlap}

A plain `cron` entry runs on every invocation evaluating a matching minute.
Use `withoutOverlapping` with a shared [cache store](cache.md) when replicas
must coordinate. Use the same entry name, cache backend, and namespace across
scheduler processes. It claims a due minute within five minutes of that
minute, then attempts a lease. If another invocation has the claim or lease,
the action is skipped without catch-up. An action failure does not clear the
minute claim for retry. Choose a lease longer than the expected action and
keep durable side effects idempotent. A dispatch action holds the lease only
while dispatching. See the [scheduler fixture][fixture] for overlap and
timing behavior.

In Tasks, set `SCHEDULE_CACHE_BACKEND` to `postgres` (default) or `redis`.
For PostgreSQL, run `migrate` to create the cache tables. For Redis, set
`REDIS_URL` and keep scheduler keys from being evicted. Use the same
`SCHEDULE_CACHE_NAMESPACE` across replicas and distinct namespaces for
independent applications sharing the cache.

## Verify a scheduled report {#verify-scheduled-report}

With the pinned [sample's][sample] web and worker processes running and
`DEMO_FAIL_REPORTS=false` on the worker, run this in the sample directory.

```sh
java -jar target/background-jobs-1.0-SNAPSHOT.jar schedule:run
```

The UTC entry is due every minute and prints `Scheduled report <id>` after
dispatch. Fetch `/reports/<id>` until it returns HTTP 200 with
`"source":"schedule"`. Each manual invocation queues a separate report.
Run `bash verify.sh` from the sample directory to check both the queue retry
and scheduled report flows with PostgreSQL 18 and separate web and worker JVMs.

[main]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/Main.java
[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/scheduling/SchedulerTest.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/README.md
