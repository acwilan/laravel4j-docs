---
slug: /queue-workers
---

# Queue backends and workers

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Connect producers and workers {#choose-a-backend}

The generated Tasks app selects its backend with `QUEUE_BACKEND`. Give
producers, workers, and inspection commands the same backend settings.

| Backend | Services and configuration | What operators see |
| --- | --- | --- |
| `postgres` (default) | PostgreSQL with the [queue migrations](queues.md#dispatch-a-job), configured by `DB_URL`, `DB_USER`, and `DB_PASSWORD`. | Queue and failure journal share the database. Claiming uses row locks with `SKIP LOCKED`. Failed-job moves and manual retries are atomic. |
| `redis` | [Standalone Redis 7+](redis.md) with persistence and a non-evicting policy. Set `REDIS_URL` and use the same `QUEUE_REDIS_NAMESPACE` on each process (default `default`). | Redis stores active and failed jobs, with atomic Lua transitions. Lease and backoff are capped at 365 days. Restart durability depends on persistence. |
| `sqs` | Standard SQS queue and PostgreSQL for the failure journal. Set `SQS_QUEUE_URL` and database settings, using the SDK's default region and credential chains. For a local emulator, supply `SQS_ENDPOINT`. | Status counts for SQS messages are approximate. Backoff uses visibility and counts as in flight. Standard delivery can duplicate or reorder jobs. |

For SQS, use a dedicated queue with zero delivery delay. Leave native redrive
disabled or set its threshold above the largest application attempt budget so
the worker can archive expired final attempts. Leases and backoff round up
to seconds and must fit the SQS visibility window. The worker needs
`ReceiveMessage`, `DeleteMessage`, and `ChangeMessageVisibility`. Status
needs `GetQueueAttributes`, and dispatch and retry need `SendMessage`.
Keep retried PostgreSQL journal rows for at least the SQS retention period.
Manual retry sends a message and commits a database update separately.
A crash or ambiguous send can produce another copy with the same UUID.
See the [backend integration fixture][backend-test] for local test wiring.

## Observe retries and restart workers {#operate-workers}

A handler exception or unknown job type releases the job with its configured
fixed backoff while attempts remain. A crash can leave a job reserved until
the lease expires. A worker archives final failures, including expired final
leases, when it processes them. Design handlers for repeat delivery.

Run the Tasks worker under a supervisor and restart it to load new handlers or
settings. `queue:work --once` performs a single poll. Defaults are a
90-second lease (`--lease-seconds`) and 1000 ms idle poll (`--poll-ms`).
Use a lease longer than expected handler runtime. The worker neither renews
the lease nor forcibly stops a long handler. On SIGTERM or SIGINT the Tasks
entry point requests a graceful stop. Allow time for the current poll, handler,
and acknowledgment before forced termination.

Use `queue:status` for ready, in-flight, delayed and failed counts,
`queue:failed` for recent failed IDs, and `queue:inspect <id>` for details
including the payload. After resolving the cause, `queue:retry <id>` requeues
the same ID with a fresh attempt budget. These are commands in the
[Tasks starter][starter], alongside the backend configuration.

## Retry a report locally {#retry-a-report}

After [submitting a report](queues.md#submit-a-report), use the same database
settings in all terminals. Start the sample worker with the demo source down.

```sh
DEMO_FAIL_REPORTS=true java -jar target/background-jobs-1.0-SNAPSHOT.jar queue:work
```

Run `java -jar target/background-jobs-1.0-SNAPSHOT.jar queue:failed` until
the original ID appears with `attempts=1` and `ReportSourceUnavailable`.
The sample sets a one-attempt budget. Stop the worker with Ctrl+C and restart
with `DEMO_FAIL_REPORTS=false`.

```sh
java -jar target/background-jobs-1.0-SNAPSHOT.jar queue:retry "$report_id"
curl -i "http://127.0.0.1:8080/reports/$report_id"
```

Set `report_id` to the original ID. Retry prints `Requeued <id>`. Poll the
GET until it returns HTTP 200 with the same ID and `"source":"web"`. On a
fresh database `queue:failed` then prints `No failed jobs.`. See the
[pinned sample walkthrough][sample] for setup and cleanup.

[backend-test]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/test/java/example/tasks/QueueBackendIT.java
[starter]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/README.md
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/README.md
