---
slug: /queues
---

# Queues

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Dispatch a job {#dispatch-a-job}

A producer writes work to a queue and can return before the work finishes.
A separate `QueueWorker` polls the same backend and looks up a handler by
the job type string. Agree on job type and payload format across deployments.
Use identifiers or small serialized inputs that a worker can read without the
original HTTP request.

For PostgreSQL, add `laravel4j-database` and the PostgreSQL JDBC driver.
Apply application migrations based on the Tasks starter's [queue schema][v5]
and [operations migration][v6]. Construct `PostgresQueue` with your jOOQ
`DSLContext`. Its `dispatch(type, payload, maxAttempts, backoff)` returns a
UUID for correlation. To commit a domain write and dispatch together, use
a `PostgresQueue` constructed with the transaction's `DSLContext`.

On the worker, map each job type to a `QueueWorker.Handler`. For writes in
the same PostgreSQL database, use `PostgresQueue.transactional` and perform
them through the handler's transaction so they commit with consumption of
the job. For external effects, use the job UUID as an idempotency key when
the destination supports it.

## Submit a report locally {#submit-a-report}

Build the pinned [background jobs sample][sample] with Java 25 and run its
migration and web command against disposable PostgreSQL 18. Start with the
worker stopped. The sample owns the commands shown here.

```sh
curl -i -X POST http://127.0.0.1:8080/reports
```

Expect HTTP 202 with a job ID and a `Location` header. A GET to that location
returns 404 until a report has been written. The [worker walkthrough](queue-workers.md#retry-a-report)
uses this ID to demonstrate terminal failure and recovery.

See [JobsApp.java][app] for the producer and worker wiring and
[JobsWorkflowIT.java][sample-test] for the process-level verification.

[v5]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/resources/db/migration/V5__create_job_queue.sql
[v6]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/resources/db/migration/V6__add_queue_operations.sql
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/README.md
[app]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/src/main/java/example/jobs/JobsApp.java
[sample-test]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/background-jobs/src/test/java/example/jobs/JobsWorkflowIT.java
