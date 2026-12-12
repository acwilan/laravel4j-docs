---
slug: /workflows
---

# Durable workflows

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Start a checkpointed run {#start-a-workflow}

Use `PostgresWorkflows` from `laravel4j-database` for an ordered sequence
of steps that must resume after a worker restart. Apply the
[queue migrations](queues.md#dispatch-a-job) first, then apply the
[workflow schema][schema] as a new migration. Use the same PostgreSQL
database and schema for checkpoints and jobs.

Register a workflow type with an ordered list of steps in the producer and
worker. Register `workflows.handler()` under `PostgresWorkflows.JOB_TYPE`
on each worker that polls this queue. Call `start` with a caller-supplied
UUID, type, text input, maximum attempts per step, and backoff. Save the UUID
before retrying the start. An identical start with that UUID reuses the run.
Conflicting parameters fail. Keep definitions stable for active runs and use
a new type for a changed sequence.

## Inspect and resume a failed step {#resume-a-workflow}

Each step reads the committed text state and returns the next state. The worker
commits the checkpoint, next job if any, and consumption of the current job
together. Writes through the step's `transaction()` join that commit. A
worker restart can redeliver the unfinished step after the lease expires.

Bound step runtime because the transaction holds locks while the step runs.
Use `idempotencyKey()` with external services that can deduplicate side
effects. The key is stable for a workflow UUID and step index, including after
manual retry. External effects can survive a database rollback.

Use `inspect(workflowId)` to read the committed state, completed step count,
pending job ID and any terminal failure. After correcting the cause, retry
the pending **job** ID with `PostgresQueue.retry` or the Tasks PostgreSQL
`queue:retry` command. The worker resumes from that checkpoint with a fresh
attempt budget. The [PostgreSQL workflow fixture][fixture] demonstrates the
step wiring and failure recovery.

[schema]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/main/resources/io/github/acwilan/laravel4j/database/workflow/postgres.sql
[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/test/java/io/github/acwilan/laravel4j/database/workflow/PostgresWorkflowsTest.java
